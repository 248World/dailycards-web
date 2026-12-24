import { Collection } from '../db/kv.ts';
import { catalog, courseOutline, lessonPage } from './public.ts';
import { chapterStates, isChapterComplete, type ChapterProgress, type ChapterState } from './rules.ts';
import type { Chapter, Course, Lesson } from './types.ts';

// One Redis hash per learner, so reading someone's progress never touches anyone else's data.
// Writes are single-field and idempotent (hsetnx), so repeated or simultaneous requests cannot corrupt or double-count anything.
type Rec = { id: string; at: string; courseId?: string; chapterId?: string; lessonId?: string };
const book = (accountId: string) => new Collection<Rec>(`dc:progress:${accountId}`);
const L = (lessonId: string) => `l:${lessonId}`;
const C = (chapterId: string) => `c:${chapterId}`;
const LAST = 'last';

export type ChapterView = { chapter: Chapter; lessons: (Lesson & { done: boolean })[]; state: ChapterState; progress: ChapterProgress };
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

  // A published chapter with no published lessons has nothing to learn, so it is skipped rather than blocking the chapters after it.
  const real = o.outline.filter((x) => x.lessons.length > 0);
  const progress: ChapterProgress[] = real.map(({ chapter, lessons }) => {
    // Once a chapter has been completed it stays completed, even if lessons are added to it later.
    if (sticky.has(chapter.id)) return { lessonsDone: lessons.length, lessonsTotal: lessons.length, exercisesDone: 0, exercisesTotal: 0, assessmentPassed: true };
    return {
      lessonsDone: lessons.filter((l) => doneLessons.has(l.id)).length, lessonsTotal: lessons.length,
      exercisesDone: 0, exercisesTotal: chapter.requiredExercises.length, // exercises are completed through the Code Lab (Phase 5)
      assessmentPassed: !chapter.hasAssessment, // assessments are scored on the server (Phase 6)
    };
  });
  const states = chapterStates(progress);
  const chapters: ChapterView[] = real.map(({ chapter, lessons }, i) => ({
    chapter, state: states[i], progress: progress[i], lessons: lessons.map((l) => ({ ...l, done: doneLessons.has(l.id) })),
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

export async function completeLesson(accountId: string, lessonId: string): Promise<CompleteResult> {
  const page = await lessonPage(lessonId);
  if (!page) return { ok: false, error: 'not_found' };
  const before = await courseProgress(accountId, page.course.id);
  const chBefore = before?.chapters.find((c) => c.lessons.some((l) => l.id === lessonId));
  if (!before || !chBefore) return { ok: false, error: 'not_found' };
  // Locked chapters cannot be progressed, even by sending the request by hand.
  if (chBefore.state === 'locked') return { ok: false, error: 'locked' };

  const b = book(accountId);
  const now = new Date().toISOString();
  await b.putIfAbsent({ id: L(lessonId), at: now, courseId: page.course.id, chapterId: page.chapter.id, lessonId });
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

export async function deleteProgress(accountId: string) { await book(accountId).clear(); }
