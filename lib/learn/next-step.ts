// Pure helpers that say what a learner should do next, in the order a course asks for it:
// remaining lessons, then required practice, then the chapter assessment, then the next chapter.
// They only read progress the server already computed; they never decide what is unlocked.
import type { CourseProgress } from './progress.ts';

export type Step = { kind: 'lesson' | 'practice' | 'assessment' | 'course'; href: string; label: string; sub: string };

const lessonHref = (courseId: string, id: string) => `/learn/${courseId}/${id}`;
const FINISH: (c: string) => Step = (c) => ({ kind: 'course', href: `/learn/${c}`, label: 'Finish', sub: 'Back to the course overview' });

/** The first thing still to do in chapter `ci`, treating one lesson and/or one exercise as already done. */
function inChapter(cp: CourseProgress, ci: number, done: { lesson?: string; exercise?: string } = {}): Step {
  const c = cp.course.id, cv = cp.chapters[ci];
  const lesson = cv.lessons.find((l) => !l.done && l.id !== done.lesson);
  if (lesson) return { kind: 'lesson', href: lessonHref(c, lesson.id), label: 'Next', sub: lesson.title };
  const ex = cv.exercises.find((x) => x.required && !x.done && x.id !== done.exercise);
  if (ex) return { kind: 'practice', href: `/learn/${c}/lab/${ex.id}`, label: 'Next: practice', sub: ex.title };
  if (cv.chapter.hasAssessment && cv.assessmentPct === null) return { kind: 'assessment', href: `/learn/${c}/assessment/${cv.chapter.id}`, label: 'Chapter assessment', sub: 'Check what you learned' };
  const nc = cp.chapters[ci + 1];
  if (nc && nc.lessons[0]) return { kind: 'lesson', href: lessonHref(c, nc.lessons[0].id), label: 'Next chapter', sub: nc.chapter.title };
  return FINISH(c);
}

/** The step after finishing `lessonId`. Within a chapter that is the next lesson; at the end of one it is whatever the chapter still needs. */
export function stepAfterLesson(cp: CourseProgress, lessonId: string): Step {
  const ci = cp.chapters.findIndex((c) => c.lessons.some((l) => l.id === lessonId));
  if (ci < 0) return FINISH(cp.course.id);
  const lessons = cp.chapters[ci].lessons, i = lessons.findIndex((l) => l.id === lessonId);
  const nx = lessons[i + 1];
  if (nx) return { kind: 'lesson', href: lessonHref(cp.course.id, nx.id), label: 'Next', sub: nx.title };
  return inChapter(cp, ci, { lesson: lessonId });
}

/** The step after passing `exerciseId`. */
export function stepAfterExercise(cp: CourseProgress, exerciseId: string): Step {
  const ci = cp.chapters.findIndex((c) => c.exercises.some((x) => x.id === exerciseId));
  return ci < 0 ? FINISH(cp.course.id) : inChapter(cp, ci, { exercise: exerciseId });
}

/** Why a chapter is locked: what is still outstanding in the first chapter that is not complete, and where to go to do it. */
export function blocker(cp: CourseProgress) {
  const ci = cp.chapters.findIndex((c) => c.state !== 'completed');
  if (ci < 0) return null;
  const cv = cp.chapters[ci];
  return {
    chapterTitle: cv.chapter.title,
    lessonsLeft: cv.lessons.filter((l) => !l.done).length,
    practice: cv.exercises.filter((x) => x.required && !x.done).map((x) => x.title),
    assessment: !!cv.chapter.hasAssessment && cv.assessmentPct === null,
    step: inChapter(cp, ci),
  };
}
