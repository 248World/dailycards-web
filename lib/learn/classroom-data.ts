import type { OutlineChapter } from '@/components/classroom/types';
import type { courseProgress } from './progress';

type CP = NonNullable<Awaited<ReturnType<typeof courseProgress>>>;

/** The course menu shown beside lessons, practice and assessments. A locked chapter sends no lesson titles and no practice, only how many lessons it has. */
export function outlineChapters(cp: CP, courseId: string, currentChapterId: string, currentLessonId: string | null): OutlineChapter[] {
  return cp.chapters.map((c, i): OutlineChapter => {
    const ready = !!c.chapter.hasAssessment && c.progress.lessonsDone >= c.progress.lessonsTotal && c.progress.exercisesDone >= c.progress.exercisesTotal;
    return {
      id: c.chapter.id, title: c.chapter.title, n: i + 1, state: c.state, current: c.chapter.id === currentChapterId,
      done: c.lessons.filter((l) => l.done).length, total: c.lessons.length,
      lessons: c.lessons.map((l) => ({ id: l.id, title: c.state === 'locked' ? null : l.title, done: c.state === 'locked' ? false : l.done, current: l.id === currentLessonId })),
      exercises: c.state === 'locked' ? [] : c.exercises,
      assessment: c.state === 'locked' || !c.chapter.hasAssessment ? null
        : { status: c.assessmentPct !== null ? 'passed' : ready ? 'ready' : 'waiting', pct: c.assessmentPct, href: `/learn/${courseId}/assessment/${c.chapter.id}` },
    };
  });
}
