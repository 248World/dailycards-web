import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { accounts, clearAllMemory, createGuest, register } from '../lib/accounts/store.ts';
import { queryUsers, summaries, userDetail } from '../lib/learn/users-admin.ts';
import { Collection } from '../lib/db/kv.ts';

const NOW = Date.parse('2026-12-26T12:00:00Z');
const put = (id: string, recs: { id: string; at: string; pct?: number }[]) => Promise.all(recs.map((r) => new Collection<{ id: string; at: string }>(`dc:progress:${id}`).put(r)));
async function user(email: string, name: string, created: string) {
  const r = await register({ email, password: 'correct-horse-9', name }); assert.ok(r.ok);
  await accounts.put({ ...r.value, createdAt: created }); return r.value.id;
}
beforeEach(() => clearAllMemory());

test('lists registered learners only, with XP, chapters and status', async () => {
  const a = await user('ann@x.io', 'Ann', '2026-12-01T00:00:00Z'), b = await user('bo@x.io', 'Bo', '2026-11-01T00:00:00Z'); await createGuest();
  await put(a, [{ id: 'l:1', at: '2026-12-25T10:00:00Z' }, { id: 'c:ch1', at: '2026-12-25T11:00:00Z' }]);
  await put(b, [{ id: 'l:2', at: '2026-10-01T10:00:00Z' }]);
  const rows = await summaries(NOW);
  assert.equal(rows.length, 2);
  const ann = rows.find((r) => r.name === 'Ann')!, bo = rows.find((r) => r.name === 'Bo')!;
  assert.deepEqual([ann.xp, ann.chapters, ann.status], [35, 1, 'active']);
  assert.deepEqual([bo.xp, bo.status], [10, 'inactive']);
});

test('suspended accounts show as suspended', async () => {
  const a = await user('ann@x.io', 'Ann', '2026-12-01T00:00:00Z'); await accounts.put({ ...(await accounts.get(a))!, suspended: true });
  assert.equal((await summaries(NOW))[0].status, 'suspended');
});

test('search, status filter, date filter, sort and pagination', async () => {
  for (let i = 1; i <= 7; i++) await user(`u${i}@x.io`, i === 3 ? 'Zed Special' : `User ${i}`, `2026-12-0${i}T00:00:00Z`);
  const rows = await summaries(NOW);
  assert.equal(queryUsers(rows, { q: 'SPECIAL' }).total, 1);
  assert.equal(queryUsers(rows, { q: 'u5@x' }).rows[0].email, 'u5@x.io');
  assert.equal(queryUsers(rows, { from: '2026-12-03', to: '2026-12-05' }).total, 3);
  assert.equal(queryUsers(rows, { status: 'inactive' }).total, 7);
  assert.equal(queryUsers(rows, { status: 'suspended' }).total, 0);
  assert.equal(queryUsers(rows, { sort: 'registered', dir: 'asc' }).rows[0].email, 'u1@x.io');
  assert.equal(queryUsers(rows, { sort: 'registered' }).rows[0].email, 'u7@x.io');
  const p2 = queryUsers(rows, { pageSize: 5, page: 2 }); assert.deepEqual([p2.rows.length, p2.pages, p2.page], [2, 2, 2]);
  assert.equal(queryUsers(rows, { page: 99, pageSize: 5 }).page, 2);
});

test('detail view has the learner history and never exposes guests or password hashes', async () => {
  const a = await user('ann@x.io', 'Ann', '2026-12-01T00:00:00Z'); const g = await createGuest();
  await put(a, [{ id: 'l:gone', at: '2026-12-25T10:00:00Z' }, { id: 'e:gone', at: '2026-12-25T10:05:00Z' }]);
  const d = (await userDetail(a, new Date(NOW)))!;
  assert.equal(d.account.email, 'ann@x.io'); assert.equal(d.lessons.length, 1); assert.equal(d.exercises.length, 1); assert.equal(d.xp, 20);
  assert.ok(!JSON.stringify(d).includes('hash') && !JSON.stringify(d).includes('pwv'));
  assert.equal(await userDetail(g.id), null);
  assert.equal(await userDetail('nope'), null);
});
