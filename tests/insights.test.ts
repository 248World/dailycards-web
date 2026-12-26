import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { accounts, clearAllMemory, createGuest, register, updateProfile } from '../lib/accounts/store.ts';
import { buildAnalytics, buildLeaderboard, cached, myRank } from '../lib/learn/insights.ts';
import { xpFrom, XP } from '../lib/learn/gamify.ts';
import { Collection } from '../lib/db/kv.ts';

const NOW = Date.parse('2026-12-26T12:00:00Z');
const put = (id: string, recs: { id: string; at: string; pct?: number; courseId?: string }[]) => {
  const c = new Collection<{ id: string; at: string }>(`dc:progress:${id}`);
  return Promise.all(recs.map((r) => c.put(r)));
};
async function user(email: string, name: string, board: boolean) {
  const r = await register({ email, password: 'correct-horse-9', name });
  assert.ok(r.ok); if (board) await updateProfile(r.value.id, { onBoard: true });
  return r.value.id;
}
beforeEach(() => { clearAllMemory(); new Collection('dc:insights').clearMemory(); });

test('weekly XP only counts recent records and skips the course bonus', () => {
  const recs = [{ id: 'l:a', at: '2026-12-25T10:00:00Z' }, { id: 'l:b', at: '2026-11-01T10:00:00Z' }, { id: 'e:x', at: '2026-12-26T09:00:00Z' }];
  assert.equal(xpFrom(recs, 1, '2026-12-19T00:00:00Z'), XP.lesson + XP.exercise);
  assert.equal(xpFrom(recs, 1), 2 * XP.lesson + XP.exercise + XP.course);
});

test('leaderboard shows only opted-in learners, ranks by XP and shares ranks on ties', async () => {
  const a = await user('a@x.io', 'Ann', true), b = await user('b@x.io', 'Bo', true), c = await user('c@x.io', 'Cy', false), d = await user('d@x.io', 'Di', true);
  await put(a, [{ id: 'l:1', at: '2026-12-25T10:00:00Z' }, { id: 'l:2', at: '2026-12-25T11:00:00Z' }]);
  await put(b, [{ id: 'l:3', at: '2026-12-25T10:00:00Z' }]);
  await put(c, [{ id: 'l:4', at: '2026-12-25T10:00:00Z' }, { id: 'l:5', at: '2026-12-25T10:00:00Z' }, { id: 'l:6', at: '2026-12-25T10:00:00Z' }]);
  await put(d, [{ id: 'l:7', at: '2026-12-25T10:00:00Z' }]);
  const w = await buildLeaderboard('week', NOW);
  assert.deepEqual(w.entries.map((e) => [e.name, e.rank, e.xp]), [['Ann', 1, 20], ['Bo', 2, 10], ['Di', 2, 10]]);
  assert.ok(!JSON.stringify(w).includes(a), 'no account ids in the output');
  assert.deepEqual(await myRank(b, 'week', NOW), { rank: 2, xp: 10, of: 3 });
  assert.equal(await myRank(c, 'week', NOW), null);
});

test('old activity drops off the weekly board but stays on the all-time board', async () => {
  const a = await user('a@x.io', 'Ann', true);
  await put(a, [{ id: 'l:1', at: '2026-10-01T10:00:00Z' }]);
  assert.equal((await buildLeaderboard('week', NOW)).entries.length, 0);
  assert.equal((await buildLeaderboard('all', NOW)).entries[0].xp, XP.lesson);
});

test('guests cannot join, and only a real true opts in', async () => {
  const g = await createGuest();
  const r = await updateProfile(g.id, { onBoard: true });
  assert.equal(r?.onBoard, false);
  const a = await user('a@x.io', 'Ann', false);
  assert.equal((await updateProfile(a, { onBoard: 'yes' }))?.onBoard, false);
  assert.equal((await updateProfile(a, { onBoard: true }))?.onBoard, true);
  assert.equal((await updateProfile(a, { onBoard: false }))?.onBoard, false);
});

test('suspended learners drop off the board', async () => {
  const a = await user('a@x.io', 'Ann', true);
  await put(a, [{ id: 'l:1', at: '2026-12-25T10:00:00Z' }]);
  const acc = (await accounts.get(a))!; await accounts.put({ ...acc, suspended: true });
  assert.equal((await buildLeaderboard('week', NOW)).entries.length, 0);
});

test('analytics are aggregate only and count activity windows', async () => {
  const a = await user('a@x.io', 'Ann', true), b = await user('b@x.io', 'Bo', false); await createGuest();
  await put(a, [{ id: 'l:1', at: '2026-12-26T08:00:00Z', courseId: 'js' }, { id: 'e:1', at: '2026-12-20T08:00:00Z', courseId: 'js' }]);
  await put(b, [{ id: 'l:2', at: '2026-11-20T08:00:00Z', courseId: 'js' }, { id: 'last', at: '2026-12-26T08:00:00Z' }]);
  const s = await buildAnalytics(NOW);
  assert.deepEqual(s.active, { day: 1, week: 1, month: 1 });
  assert.equal(s.learners.registered, 2); assert.equal(s.learners.guests, 1); assert.equal(s.learners.onBoard, 1);
  assert.deepEqual(s.completions, { lessons: 2, exercises: 1, assessmentsPassed: 0, chapters: 0 });
  assert.deepEqual(s.perCourse, [{ courseId: 'js', learners: 2, lessonsDone: 2 }]);
  assert.equal(s.perDay.length, 14); assert.equal(s.perDay.at(-1)!.lessons, 1);
  const text = JSON.stringify(s);
  assert.ok(!text.includes('@') && !text.includes(a) && !text.includes('Ann'));
});

test('cache serves a recent result and rebuilds after the ttl', async () => {
  let n = 0; const build = async () => ++n;
  assert.equal(await cached('k', 1000, build, 0), 1);
  assert.equal(await cached('k', 1000, build, 500), 1);
  assert.equal(await cached('k', 1000, build, 1500), 2);
});
