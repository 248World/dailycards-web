import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { clearAllMemory, createGuest, register } from '../lib/accounts/store.ts';
import { buildAnalytics, cached } from '../lib/learn/insights.ts';
import { xpFrom, XP } from '../lib/learn/gamify.ts';
import { Collection } from '../lib/db/kv.ts';

const NOW = Date.parse('2026-12-26T12:00:00Z');
const put = (id: string, recs: { id: string; at: string; pct?: number; courseId?: string }[]) => {
  const c = new Collection<{ id: string; at: string }>(`dc:progress:${id}`);
  return Promise.all(recs.map((r) => c.put(r)));
};
async function user(email: string, name: string) {
  const r = await register({ email, password: 'correct-horse-9', name });
  assert.ok(r.ok);
  return r.value.id;
}
beforeEach(() => { clearAllMemory(); new Collection('dc:insights').clearMemory(); });

test('weekly XP only counts recent records and skips the course bonus', () => {
  const recs = [{ id: 'l:a', at: '2026-12-25T10:00:00Z' }, { id: 'l:b', at: '2026-11-01T10:00:00Z' }, { id: 'e:x', at: '2026-12-26T09:00:00Z' }];
  assert.equal(xpFrom(recs, 1, '2026-12-19T00:00:00Z'), XP.lesson + XP.exercise);
  assert.equal(xpFrom(recs, 1), 2 * XP.lesson + XP.exercise + XP.course);
});

test('analytics are aggregate only and count activity windows', async () => {
  const a = await user('a@x.io', 'Ann'), b = await user('b@x.io', 'Bo'); await createGuest();
  await put(a, [{ id: 'l:1', at: '2026-12-26T08:00:00Z', courseId: 'js' }, { id: 'e:1', at: '2026-12-20T08:00:00Z', courseId: 'js' }]);
  await put(b, [{ id: 'l:2', at: '2026-11-20T08:00:00Z', courseId: 'js' }, { id: 'last', at: '2026-12-26T08:00:00Z' }]);
  const s = await buildAnalytics(NOW);
  assert.deepEqual(s.active, { day: 1, week: 1, month: 1 });
  assert.equal(s.learners.registered, 2); assert.equal(s.learners.guests, 1);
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
