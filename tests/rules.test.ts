import test from 'node:test';
import assert from 'node:assert/strict';
import { canOpenChapter, chapterStates, hasPassed, type ChapterProgress } from '../lib/learn/rules.ts';
import { isoDay, streakOf } from '../lib/streak.ts';

const p = (o: Partial<ChapterProgress> = {}): ChapterProgress => ({ lessonsDone: 0, lessonsTotal: 4, exercisesDone: 0, exercisesTotal: 2, assessmentPassed: false, ...o });
const done = p({ lessonsDone: 4, exercisesDone: 2, assessmentPassed: true });

test('pass mark is exactly 80%', () => {
  assert.equal(hasPassed(4, 5), true);
  assert.equal(hasPassed(79, 100), false);
  assert.equal(hasPassed(80, 100), true);
  assert.equal(hasPassed(7, 10), false);
  assert.equal(hasPassed(8, 10), true);
});
test('scoring rejects impossible or hostile input', () => {
  for (const [c, t] of [[-1, 5], [6, 5], [1, 0], [1.5, 5], [NaN, 5], [5, Infinity]]) assert.equal(hasPassed(c as number, t as number), false);
});
test('first chapter is available, the rest are locked', () => {
  assert.deepEqual(chapterStates([p(), p(), p()]), ['available', 'locked', 'locked']);
});
test('completing a chapter unlocks only the next one', () => {
  assert.deepEqual(chapterStates([done, p(), p()]), ['completed', 'available', 'locked']);
});
test('lessons and exercises without a passed assessment do not complete a chapter', () => {
  const almost = p({ lessonsDone: 4, exercisesDone: 2, assessmentPassed: false });
  assert.deepEqual(chapterStates([almost, p()]), ['in_progress', 'locked']);
});
test('a passed assessment without finished lessons does not complete a chapter', () => {
  const skip = p({ lessonsDone: 0, assessmentPassed: true });
  assert.equal(chapterStates([skip, p()])[1], 'locked');
});
test('a later chapter cannot be opened by skipping an earlier one', () => {
  const list = [p({ lessonsDone: 2 }), p(), p()];
  assert.equal(canOpenChapter(list, 0), true);
  assert.equal(canOpenChapter(list, 1), false);
  assert.equal(canOpenChapter(list, 2), false);
  assert.equal(canOpenChapter(list, 99), false);
  assert.equal(canOpenChapter(list, -1), false);
});
test('revisiting a completed chapter stays completed', () => {
  assert.deepEqual(chapterStates([done, done, p()]), ['completed', 'completed', 'available']);
});

test('streak counts consecutive days only', () => {
  const t = '2026-03-10';
  assert.equal(streakOf(['2026-03-10', '2026-03-09', '2026-03-08'], t).current, 3);
  assert.equal(streakOf(['2026-03-09', '2026-03-08'], t).current, 2); // not yet read today, still alive
  assert.equal(streakOf(['2026-03-07'], t).current, 0); // broken
  assert.equal(streakOf(['2026-03-10', '2026-03-08'], t).current, 1);
});
test('streak handles month and year boundaries and best streak', () => {
  assert.equal(streakOf(['2026-01-01', '2025-12-31', '2025-12-30'], '2026-01-01').current, 3);
  assert.equal(streakOf(['2026-03-01', '2026-02-28', '2026-02-27', '2026-02-10'], '2026-03-01').current, 3);
  const s = streakOf(['2026-01-01', '2026-01-02', '2026-01-03', '2026-02-01'], '2026-02-01');
  assert.equal(s.best, 3); assert.equal(s.current, 1); assert.equal(s.totalDays, 4);
});
test('isoDay formats local dates', () => assert.equal(isoDay(new Date(2026, 0, 5)), '2026-01-05'));
