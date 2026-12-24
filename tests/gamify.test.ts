import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { computeStats, levelOf, XP } from '../lib/learn/gamify.ts';
import { makeTicket, ticketShowsReading } from '../lib/learn/ticket.ts';
import { chapters, courses, lessons, technologies } from '../lib/learn/repo.ts';
import { questions } from '../lib/learn/questions.ts';
import { exercises } from '../lib/learn/exercises.ts';
import { catalog } from '../lib/learn/public.ts';
import { completeLesson, deleteProgress, recordsOf } from '../lib/learn/progress.ts';

const NOW = new Date('2026-12-24T12:00:00Z');
const l = (id: string, day: string, extra = {}) => ({ id: `l:${id}`, at: `${day}T10:00:00Z`, ...extra });

test('levels follow 100*(n-1)^2 and never go negative', () => {
  assert.equal(levelOf(0).level, 1); assert.equal(levelOf(99).level, 1);
  assert.equal(levelOf(100).level, 2); assert.equal(levelOf(399).level, 2); assert.equal(levelOf(400).level, 3);
  const x = levelOf(150); assert.deepEqual([x.from, x.to, x.into, x.span], [100, 400, 50, 300]);
  assert.equal(levelOf(-5).level, 1);
});

test('XP is derived from records: each kind counts once', () => {
  const recs = [l('a', '2026-12-24'), l('b', '2026-12-24'), { id: 'e:x', at: '2026-12-24T11:00:00Z' }, { id: 'a:ch', at: '2026-12-24T11:30:00Z', pct: 100 }, { id: 'c:ch', at: '2026-12-24T11:31:00Z' }];
  const s = computeStats(recs, 1, NOW);
  assert.equal(s.xp, 2 * XP.lesson + XP.exercise + XP.assessment + XP.perfect + XP.chapter + XP.course);
  assert.deepEqual(computeStats(recs, 1, NOW), s); // re-running gives the same answer
});

test('a non-perfect pass gets no perfect bonus', () => {
  assert.equal(computeStats([{ id: 'a:ch', at: '2026-12-24T11:00:00Z', pct: 80 }], 0, NOW).xp, XP.assessment);
});

test('lessons completed too fast earn no XP and no streak, but are not hidden', () => {
  const s = computeStats([l('a', '2026-12-24', { engaged: false }), l('b', '2026-12-24')], 0, NOW);
  assert.equal(s.xp, XP.lesson);
  const only = computeStats([l('a', '2026-12-24', { engaged: false })], 0, NOW);
  assert.deepEqual([only.xp, only.streak.current, only.achievements.find((a) => a.id === 'first-lesson')!.earned], [0, 0, false]);
});

test('streaks: consecutive UTC days, alive until the end of the next day, and a gap resets it', () => {
  const run = (days: string[]) => computeStats(days.map((d, i) => l(`x${i}`, d)), 0, NOW).streak;
  assert.deepEqual(run(['2026-12-22', '2026-12-23', '2026-12-24']), { current: 3, best: 3, activeToday: true, activeDays: 3 });
  assert.equal(run(['2026-12-22', '2026-12-23']).current, 2); // not yet today, still alive
  assert.equal(run(['2026-12-20', '2026-12-21']).current, 0); // lapsed
  assert.equal(run(['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-24']).best, 3);
  assert.equal(run(['2026-12-24', '2026-12-24']).current, 1); // two lessons the same day is one day
});

test('achievements unlock from records', () => {
  const none = computeStats([], 0, NOW).achievements; assert.ok(none.every((a) => !a.earned));
  const days = Array.from({ length: 7 }, (_, i) => l(`d${i}`, `2026-12-${String(18 + i).padStart(2, '0')}`));
  const ids = (r: typeof days) => computeStats(r, 0, NOW).achievements.filter((a) => a.earned).map((a) => a.id);
  assert.ok(ids(days).includes('streak-7') && ids(days).includes('streak-3') && !ids(days).includes('streak-30'));
  assert.ok(ids(days).includes('ten-lessons') === false);
});

test('a reading ticket proves time on the page, and only for that lesson', () => {
  const S = 'secret', t0 = 1_700_000_000_000;
  const t = makeTicket(S, 'variables', t0);
  assert.equal(ticketShowsReading(S, t, 'variables', t0 + 5_000), false);   // too quick
  assert.equal(ticketShowsReading(S, t, 'variables', t0 + 20_000), true);
  assert.equal(ticketShowsReading(S, t, 'setting-up', t0 + 20_000), false);   // another lesson
  assert.equal(ticketShowsReading('other', t, 'variables', t0 + 20_000), false); // wrong key / forged
  assert.equal(ticketShowsReading(S, t, 'variables', t0 + 25 * 3600_000), false); // stale
  assert.equal(ticketShowsReading(S, t.slice(0, -2) + 'xx', 'variables', t0 + 20_000), false);
  for (const junk of [undefined, null, 5, '', 'a.b', {}]) assert.equal(ticketShowsReading(S, junk, 'variables', t0 + 20_000), false);
});

test('completeLesson records engagement, and a quick completion still progresses the chapter', async () => {
  for (const c of [technologies, courses, chapters, lessons, questions, exercises]) c.clearMemory();
  await deleteProgress('ann'); await catalog();
  await completeLesson('ann', 'what-is-javascript', false);
  await completeLesson('ann', 'how-javascript-works', true);
  const recs = await recordsOf('ann');
  assert.equal(recs.find((r) => r.id === 'l:what-is-javascript')!.engaged, false);
  assert.equal(recs.find((r) => r.id === 'l:how-javascript-works')!.engaged, undefined);
  assert.equal(computeStats(recs, 0).xp, XP.lesson);
});
