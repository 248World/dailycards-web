import { Collection } from '../db/kv.ts';
import { exercises } from './exercises.ts';
import { matchCommand } from './terminal.ts';
import { catalog, courseOutline, lessonPage } from './public.ts';
import { chapters as chapterStore } from './repo.ts';
import { chapterStates, isChapterComplete, type ChapterProgress, type ChapterState } from './rules.ts';
import type { Chapter, Course, Exercise, Lesson } from './types.ts';

// One Redis hash per learner, so reading someone's progress never touches anyone else's data.
// Writes are single-field and idempotent (hsetnx), so repeated or simultaneous requests cannot corrupt or double-count anything.
type Rec = { id: string; at: string; courseId?: string; chapterId?: string; lessonId?: string; engaged?: boolean; pct?: number; n?: number };
const book = (accountId: string) => new Collection<Rec>(`dc:progress:${accountId}`);
const L = (lessonId: string) => `l:${lessonId}`;
const C = (chapterId: string) => `c:${chapterId}`;
const A = (chapterId: string) => `a:${chapterId}`;
const E = (exerciseId: string) => `e:${exerciseId}`;
const T = (exerciseId: string) => `t:${exerciseId}`;
const LAST = 'last';

export type ChapterView = {
  chapter: Chapter; lessons: (Lesson & { done: boolean })[]; state: ChapterState; progress: ChapterProgress;
  /** Published practice exercises. Required ones must be done before the assessment. */
  exercises: { id: string; title: string; required: boolean; done: boolean }[];
  /** Percentage of the passing attempt, or null if not passed yet. Only meaningful when the chapter has an assessment. */
  assessmentPct: number | null;
};
export type CourseProgress = {
  course: Course; chapters: ChapterView[];
  lessonsDone: number; lessonsTotal: number; completed: boolean;
  /** The first unfinished lesson in the first chapter the learner can open, or null when everything is done. */
  next: Lesson | null;
};

/** accountId null means a visitor with no session: they have no progress, so only the first chapter is open. */
export async function courseProgress(accountId: string | null, courseId: string): Promise<CourseProgress | null> {
  const o = await courseOutline(courseId);
  if (!o) return null;
  const recs = accountId ? await book(accountId).all() : [];
  const doneLessons = new Set(recs.filter((r) => r.id.startsWith('l:')).map((r) => r.id.slice(2)));
  const sticky = new Set(recs.filter((r) => r.id.startsWith('c:')).map((r) => r.id.slice(2)));
  const passedAssess = new Set(recs.filter((r) => r.id.startsWith('a:')).map((r) => r.id.slice(2)));
  const doneEx = new Set(recs.filter((r) => r.id.startsWith('e:')).map((r) => r.id.slice(2)));
  const allEx = (await exercises.all()).filter((e) => e.status === 'published').sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  const exOf = (chapterId: string) => allEx.filter((e) => e.chapterId === chapterId);

  // A published chapter with no published lessons has nothing to learn, so it is skipped rather than blocking the chapters after it.
  const real = o.outline.filter((x) => x.lessons.length > 0);
  const progress: ChapterProgress[] = real.map(({ chapter, lessons }) => {
    // Once a chapter has been completed it stays completed, even if lessons are added to it later.
    if (sticky.has(chapter.id)) return { lessonsDone: lessons.length, lessonsTotal: lessons.length, exercisesDone: 0, exercisesTotal: 0, assessmentPassed: true };
    return {
      lessonsDone: lessons.filter((l) => doneLessons.has(l.id)).length, lessonsTotal: lessons.length,
      exercisesDone: exOf(chapter.id).filter((e) => e.required && doneEx.has(e.id)).length,
      exercisesTotal: exOf(chapter.id).filter((e) => e.required).length,
      // A chapter with an assessment needs a server-recorded pass. The score is never accepted from the browser.
      assessmentPassed: !chapter.hasAssessment || passedAssess.has(chapter.id),
    };
  });
  const states = chapterStates(progress);
  const chapters: ChapterView[] = real.map(({ chapter, lessons }, i) => ({
    chapter, state: states[i], progress: progress[i],
    exercises: exOf(chapter.id).map((e) => ({ id: e.id, title: e.title, required: e.required, done: doneEx.has(e.id) })),
    lessons: lessons.map((l) => ({ ...l, done: doneLessons.has(l.id) })),
    assessmentPct: passedAssess.has(chapter.id) ? ((recs.find((r) => r.id === A(chapter.id)) as (Rec & { pct?: number }) | undefined)?.pct ?? 100) : null,
  }));
  const open = chapters.find((c) => c.state !== 'locked' && c.state !== 'completed');
  const next = open?.lessons.find((l) => !l.done) ?? null;
  const total = chapters.reduce((n, c) => n + c.lessons.length, 0);
  const done = chapters.reduce((n, c) => n + c.lessons.filter((l) => l.done).length, 0);
  return { course: o.course, chapters, lessonsDone: done, lessonsTotal: total, completed: chapters.length > 0 && chapters.every((c) => c.state === 'completed'), next };
}

/** May this visitor read this lesson? The server asks this on every lesson request. */
export async function lessonAccess(accountId: string | null, courseId: string, lessonId: string): Promise<'open' | 'locked' | 'missing'> {
  const cp = await courseProgress(accountId, courseId);
  const ch = cp?.chapters.find((c) => c.lessons.some((l) => l.id === lessonId));
  if (!cp || !ch) return 'missing';
  return ch.state === 'locked' ? 'locked' : 'open';
}

export type CompleteResult =
  | { ok: true; lessonId: string; chapterCompleted: boolean; courseCompleted: boolean; nextLessonId: string | null; unlockedChapter: string | null }
  | { ok: false; error: 'not_found' | 'locked' };

/** `engaged` is false when the lesson was completed faster than it can be read: progress counts, XP and streak credit do not. */
export async function completeLesson(accountId: string, lessonId: string, engaged = true): Promise<CompleteResult> {
  const page = await lessonPage(lessonId);
  if (!page) return { ok: false, error: 'not_found' };
  const before = await courseProgress(accountId, page.course.id);
  const chBefore = before?.chapters.find((c) => c.lessons.some((l) => l.id === lessonId));
  if (!before || !chBefore) return { ok: false, error: 'not_found' };
  // Locked chapters cannot be progressed, even by sending the request by hand.
  if (chBefore.state === 'locked') return { ok: false, error: 'locked' };

  const b = book(accountId);
  const now = new Date().toISOString();
  await b.putIfAbsent({ id: L(lessonId), at: now, courseId: page.course.id, chapterId: page.chapter.id, lessonId, ...(engaged ? {} : { engaged: false }) });
  await b.put({ id: LAST, at: now, courseId: page.course.id, chapterId: page.chapter.id, lessonId });

  const after = (await courseProgress(accountId, page.course.id))!;
  const chAfter = after.chapters.find((c) => c.chapter.id === page.chapter.id)!;
  const chapterCompleted = isChapterComplete(chAfter.progress);
  if (chapterCompleted) await b.putIfAbsent({ id: C(page.chapter.id), at: now, courseId: page.course.id, chapterId: page.chapter.id });
  const final = chapterCompleted ? (await courseProgress(accountId, page.course.id))! : after;
  const idx = final.chapters.findIndex((c) => c.chapter.id === page.chapter.id);
  const wasLocked = before.chapters[idx + 1]?.state === 'locked';
  const nowOpen = final.chapters[idx + 1] && final.chapters[idx + 1].state !== 'locked';
  return {
    ok: true, lessonId, chapterCompleted, courseCompleted: final.completed, nextLessonId: final.next?.id ?? null,
    unlockedChapter: chapterCompleted && wasLocked && nowOpen ? final.chapters[idx + 1].chapter.title : null,
  };
}

export type ExerciseResult =
  | { ok: true; exerciseId: string; exercisesDone: number; exercisesTotal: number; chapterCompleted: boolean; unlockedChapter: string | null; courseCompleted: boolean }
  | { ok: false; error: 'not_found' | 'locked' };

/**
 * Records that the learner finished an exercise. The code runs in the learner's own browser, so this is a record of
 * the learner's report, not proof: nothing important (assessment scores, certificates) depends on it alone.
 */
export async function completeExercise(accountId: string, exerciseId: string, viaTerminal = false): Promise<ExerciseResult> {
  const ex = await exercises.get(exerciseId);
  if (!ex || ex.status !== 'published') return { ok: false, error: 'not_found' };
  // Terminal exercises are completed only by the server's own step checks, never by a request that just says "done".
  if (ex.kind === 'terminal' && !viaTerminal) return { ok: false, error: 'not_found' };
  const loc = await locateChapter(ex.chapterId);
  if (!loc) return { ok: false, error: 'not_found' };
  const before = await courseProgress(accountId, loc.courseId);
  const idx = before?.chapters.findIndex((c) => c.chapter.id === ex.chapterId) ?? -1;
  if (!before || idx < 0) return { ok: false, error: 'not_found' };
  if (before.chapters[idx].state === 'locked') return { ok: false, error: 'locked' };
  const b = book(accountId);
  const now = new Date().toISOString();
  await b.putIfAbsent({ id: E(exerciseId), at: now, courseId: loc.courseId, chapterId: ex.chapterId, lessonId: exerciseId });
  await b.put({ id: LAST, at: now, courseId: loc.courseId, chapterId: ex.chapterId, lessonId: exerciseId });
  const after = (await finalizeChapter(accountId, loc.courseId, ex.chapterId))!;
  const ch = after.chapters[idx];
  return {
    ok: true, exerciseId, exercisesDone: ch.progress.exercisesDone, exercisesTotal: ch.progress.exercisesTotal,
    chapterCompleted: ch.state === 'completed', courseCompleted: after.completed,
    unlockedChapter: ch.state === 'completed' && before.chapters[idx + 1]?.state === 'locked' && after.chapters[idx + 1]?.state !== 'locked' ? after.chapters[idx + 1].chapter.title : null,
  };
}

export type TerminalResult =
  | { ok: true; matched: true; output: string; step: number; total: number; done: boolean; unlockedChapter: string | null }
  | { ok: true; matched: false; message: string; step: number; total: number }
  | { ok: false; error: 'not_found' | 'locked' };

/** How many steps of a terminal exercise this learner has completed (kept on the server, so it survives a refresh or a new device). */
export async function terminalStep(accountId: string, exerciseId: string): Promise<number> {
  return (await book(accountId).get(T(exerciseId)))?.n ?? 0;
}

/**
 * One command in a guided terminal. The server checks it against the CURRENT step only, so steps cannot be skipped
 * and the accepted answers never reach the browser. Nothing is executed: the command is only compared with patterns.
 * Finishing the last step records the exercise as complete, and that record rests on the server's own check.
 */
export async function terminalAdvance(accountId: string, exerciseId: string, command: string, reset = false, localize: (e: Exercise) => Exercise = (e) => e): Promise<TerminalResult> {
  const stored = await exercises.get(exerciseId);
  const ex = stored && localize(stored);
  if (!ex || ex.status !== 'published' || ex.kind !== 'terminal' || !ex.steps?.length) return { ok: false, error: 'not_found' };
  const loc = await locateChapter(ex.chapterId);
  if (!loc) return { ok: false, error: 'not_found' };
  const cp = await courseProgress(accountId, loc.courseId);
  const view = cp?.chapters.find((c) => c.chapter.id === ex.chapterId);
  if (!view) return { ok: false, error: 'not_found' };
  if (view.state === 'locked') return { ok: false, error: 'locked' };

  const b = book(accountId);
  const total = ex.steps.length;
  const now = new Date().toISOString();
  const n = await terminalStep(accountId, exerciseId);
  if (reset) { await b.put({ id: T(exerciseId), at: now, n: 0 }); return { ok: true, matched: false, message: 'Restarted from step 1.', step: 0, total }; }
  if (n >= total) return { ok: true, matched: false, message: 'You have finished this exercise. Choose "Practise again" to restart it.', step: n, total };

  const step = ex.steps[n];
  if (!matchCommand(command, step.accept)) {
    return { ok: true, matched: false, step: n, total, message: step.wrong || 'That is not the command this step needs. Re-read the task, or type hint.' };
  }
  await b.put({ id: T(exerciseId), at: now, n: n + 1 });
  let unlocked: string | null = null;
  if (n + 1 >= total) {
    const r = await completeExercise(accountId, exerciseId, true);
    if (r.ok) unlocked = r.unlockedChapter;
  }
  return { ok: true, matched: true, output: step.output, step: n + 1, total, done: n + 1 >= total, unlockedChapter: unlocked };
}

export async function exerciseDone(accountId: string, exerciseId: string): Promise<boolean> {
  return !!(await book(accountId).get(E(exerciseId)));
}

async function locateChapter(chapterId: string) {
  const ch = await chapterStore.get(chapterId);
  return ch && ch.status === 'published' ? { courseId: ch.courseId } : null;
}

/** Courses the learner has started, newest activity first, for the "Continue learning" row. */
export async function continueLearning(accountId: string) {
  const recs = await book(accountId).all();
  const started = new Set(recs.map((r) => r.courseId).filter(Boolean) as string[]);
  const last = recs.find((r) => r.id === LAST);
  const { courses } = await catalog();
  const out = [];
  for (const c of courses.filter((c) => started.has(c.id))) {
    const cp = await courseProgress(accountId, c.id);
    if (cp) out.push({ courseId: c.id, title: c.title, done: cp.lessonsDone, total: cp.lessonsTotal, completed: cp.completed, nextLessonId: cp.next?.id ?? null, lastAt: last?.courseId === c.id ? last.at : '' });
  }
  return out.sort((a, b) => b.lastAt.localeCompare(a.lastAt));
}

/** Records an assessment pass (once) and completes the chapter if everything else is done. */
export async function markAssessmentPassed(accountId: string, courseId: string, chapterId: string, pct: number, attemptId: string) {
  const b = book(accountId);
  const now = new Date().toISOString();
  const before = await courseProgress(accountId, courseId); // read first, to know what this pass newly unlocks
  await b.putIfAbsent({ id: A(chapterId), at: now, courseId, chapterId, lessonId: attemptId, ...({ pct } as object) });
  const after = before ? await finalizeChapter(accountId, courseId, chapterId) : null;
  const idx = before?.chapters.findIndex((c) => c.chapter.id === chapterId) ?? -1;
  const nextCh = after?.chapters[idx + 1];
  return {
    chapterCompleted: !!after?.chapters[idx] && after.chapters[idx].state === 'completed',
    unlockedChapter: nextCh && nextCh.state !== 'locked' && before?.chapters[idx + 1]?.state === 'locked' ? nextCh.chapter.title : null,
    courseCompleted: !!after?.completed,
  };
}

/** If every requirement of the chapter is met, record it as permanently completed. */
async function finalizeChapter(accountId: string, courseId: string, chapterId: string) {
  const cp = await courseProgress(accountId, courseId);
  const ch = cp?.chapters.find((c) => c.chapter.id === chapterId);
  if (ch && isChapterComplete(ch.progress)) {
    await book(accountId).putIfAbsent({ id: C(chapterId), at: new Date().toISOString(), courseId, chapterId });
    return courseProgress(accountId, courseId);
  }
  return cp;
}

export async function assessmentPassedAt(accountId: string, chapterId: string): Promise<number | null> {
  const r = (await book(accountId).all()).find((x) => x.id === A(chapterId)) as (Rec & { pct?: number }) | undefined;
  return r ? r.pct ?? 100 : null;
}

/** Raw records for XP and streak maths. Only ever called with the signed-in learner's own id. */
export const recordsOf = (accountId: string) => book(accountId).all();

export async function deleteProgress(accountId: string) { await book(accountId).clear(); }
