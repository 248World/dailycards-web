import test from 'node:test';
import assert from 'node:assert/strict';
import { blocker, stepAfterExercise, stepAfterLesson } from '../lib/learn/next-step.ts';
import type { CourseProgress } from '../lib/learn/progress.ts';

type Ch = { id: string; lessons: [string, boolean][]; ex?: [string, boolean, boolean][]; assess?: boolean; pct?: number | null; state?: string };
const cp = (chs: Ch[]) => ({
  course: { id: 'c' }, lessonsDone: 0, lessonsTotal: 0, completed: false, next: null,
  chapters: chs.map((c) => ({
    chapter: { id: c.id, title: `Chapter ${c.id}`, hasAssessment: !!c.assess },
    state: c.state ?? 'available', progress: {}, assessmentPct: c.pct ?? null,
    lessons: c.lessons.map(([id, done]) => ({ id, title: `Lesson ${id}`, done })),
    exercises: (c.ex ?? []).map(([id, required, done]) => ({ id, title: `Ex ${id}`, required, done })),
  })),
}) as unknown as CourseProgress;

test('inside a chapter the next step is simply the next lesson', () => {
  const s = stepAfterLesson(cp([{ id: 'a', lessons: [['l1', false], ['l2', false]] }]), 'l1');
  assert.deepEqual([s.kind, s.href], ['lesson', '/learn/c/l2']);
});

test('after the last lesson, required practice comes first', () => {
  const s = stepAfterLesson(cp([{ id: 'a', lessons: [['l1', true], ['l2', false]], ex: [['e1', true, false]], assess: true }]), 'l2');
  assert.deepEqual([s.kind, s.href, s.sub], ['practice', '/learn/c/lab/e1', 'Ex e1']);
});

test('optional practice is skipped; the assessment follows', () => {
  const s = stepAfterLesson(cp([{ id: 'a', lessons: [['l1', true]], ex: [['e1', false, false]], assess: true }]), 'l1');
  assert.deepEqual([s.kind, s.href], ['assessment', '/learn/c/assessment/a']);
});

test('with nothing left in the chapter it moves to the next chapter, or finishes', () => {
  const two = cp([{ id: 'a', lessons: [['l1', false]] }, { id: 'b', lessons: [['m1', false]] }]);
  const s = stepAfterLesson(two, 'l1');
  assert.deepEqual([s.kind, s.href, s.label], ['lesson', '/learn/c/m1', 'Next chapter']);
  assert.equal(stepAfterLesson(cp([{ id: 'a', lessons: [['l1', false]] }]), 'l1').kind, 'course');
});

test('a passed assessment is not offered again', () => {
  const s = stepAfterLesson(cp([{ id: 'a', lessons: [['l1', false]], assess: true, pct: 90 }]), 'l1');
  assert.equal(s.kind, 'course');
});

test('after an exercise: another required one, then the assessment', () => {
  const chs = [{ id: 'a', lessons: [['l1', true]] as [string, boolean][], ex: [['e1', true, false], ['e2', true, false]] as [string, boolean, boolean][], assess: true }];
  assert.equal(stepAfterExercise(cp(chs), 'e1').href, '/learn/c/lab/e2');
  assert.equal(stepAfterExercise(cp([{ ...chs[0], ex: [['e1', true, false]] }]), 'e1').kind, 'assessment');
});

test('blocker names the first incomplete chapter and what it needs', () => {
  const b = blocker(cp([
    { id: 'a', state: 'in_progress', lessons: [['l1', true], ['l2', false]], ex: [['e1', true, false]], assess: true },
    { id: 'b', state: 'locked', lessons: [['m1', false]] },
  ]))!;
  assert.equal(b.chapterTitle, 'Chapter a'); assert.equal(b.lessonsLeft, 1);
  assert.deepEqual(b.practice, ['Ex e1']); assert.equal(b.assessment, true); assert.equal(b.step.href, '/learn/c/l2');
  assert.equal(blocker(cp([{ id: 'a', state: 'completed', lessons: [['l1', true]] }])), null);
});
