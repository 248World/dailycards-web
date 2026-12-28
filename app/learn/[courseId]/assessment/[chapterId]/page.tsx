import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import AssessmentRunner from '@/components/AssessmentRunner';
import Classroom from '@/components/classroom/Classroom';
import { outlineChapters } from '@/lib/learn/classroom-data';
import { chapters } from '@/lib/learn/repo';
import { courseOutline } from '@/lib/learn/public';
import { courseProgress } from '@/lib/learn/progress';
import { PASS_MARK } from '@/lib/learn/rules';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ courseId: string; chapterId: string }> };

export const metadata: Metadata = { title: 'Chapter assessment', robots: { index: false, follow: false } };

export default async function AssessmentPage({ params }: P) {
  const { courseId, chapterId } = await params;
  const o = await courseOutline(courseId);
  const ch = await chapters.get(chapterId);
  if (!o || !ch || ch.courseId !== courseId || ch.status !== 'published' || !ch.hasAssessment) notFound();
  const me = await currentLearner({ headers: await headers() });
  const cp = await courseProgress(me?.id ?? null, courseId);
  if (!cp) notFound();
  const cv = cp.chapters.find((c) => c.chapter.id === ch.id);
  const lessonsLeft = cv ? cv.progress.lessonsTotal - cv.progress.lessonsDone : 0;
  const practiceLeft = cv ? cv.progress.exercisesTotal - cv.progress.exercisesDone : 0;
  const passed = !!cv && cv.assessmentPct !== null;
  const todo = [lessonsLeft > 0 ? `${lessonsLeft} ${lessonsLeft === 1 ? 'lesson' : 'lessons'}` : '', practiceLeft > 0 ? `${practiceLeft} required practice ${practiceLeft === 1 ? 'exercise' : 'exercises'}` : ''].filter(Boolean);
  return (
    <Classroom
      data={{
        courseId, courseTitle: o.course.title, tech: o.tech.name, lessonId: '', lessonTitle: 'Chapter assessment', chapterTitle: ch.title,
        lessonsDone: cp.lessonsDone, lessonsTotal: cp.lessonsTotal, lessonNo: 0, lessonCount: cp.lessonsTotal,
        chapters: outlineChapters(cp, courseId, ch.id, null), kind: 'assessment', activeId: ch.id, whereLabel: 'Assessment',
      }}
    >
      <div className="cr-article cr-wide assess">
        {!passed && todo.length > 0 && (
          <p className="assess-pre" role="note"><b>Before you start.</b> You still have {todo.join(' and ')} left in this chapter. You can read the rules below, but the assessment is meant to come after them.</p>
        )}
        <AssessmentRunner chapterId={ch.id} courseId={courseId} chapterTitle={ch.title} courseTitle={o.course.title} count={ch.questionCount ?? 5} passMark={ch.passMark ?? PASS_MARK} />
      </div>
    </Classroom>
  );
}
