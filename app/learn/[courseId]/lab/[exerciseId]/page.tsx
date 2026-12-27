import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ExerciseLab from '@/components/ExerciseLab';
import TerminalLab from '@/components/TerminalLab';
import LessonBody from '@/components/LessonBody';
import LockedNotice from '@/components/LockedNotice';
import SiteHeader from '@/components/SiteHeader';
import { exercises, forLearner } from '@/lib/learn/exercises';
import { courseProgress, exerciseDone, terminalStep } from '@/lib/learn/progress';
import { stepAfterExercise } from '@/lib/learn/next-step';
import { courseOutline } from '@/lib/learn/public';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ courseId: string; exerciseId: string }> };

export const metadata: Metadata = { title: 'Practice', robots: { index: false, follow: false } };

export default async function LabPage({ params }: P) {
  const { courseId, exerciseId } = await params;
  const o = await courseOutline(courseId);
  const raw = await exercises.get(exerciseId);
  if (!o || !raw || raw.status !== 'published' || !o.outline.some((x) => x.chapter.id === raw.chapterId)) notFound();
  const me = await currentLearner({ headers: await headers() });
  const cp = await courseProgress(me?.id ?? null, courseId);
  const ch = cp?.chapters.find((c) => c.chapter.id === raw.chapterId);
  if (!cp || !ch) notFound();
  if (ch.state === 'locked') {
    return (
      <>
        <SiteHeader />
        <main className="wrap lesson-page"><LockedNotice courseId={courseId} lockedTitle={ch.chapter.title} cp={cp} what="exercise" /></main>
      </>
    );
  }
  const after = stepAfterExercise(cp, raw.id);
  const ex = forLearner(raw); // the solution never reaches the page
  const done = me ? await exerciseDone(me.id, ex.id) : false;
  const isTerminal = ex.kind === 'terminal';
  const startStep = isTerminal && me ? await terminalStep(me.id, ex.id) : 0;
  return (
    <>
      <SiteHeader />
      <main className="wrap lesson-page lab-page">
        <p className="crumbs"><Link href="/">Learn</Link> / <Link href={`/learn/${courseId}`}>{o.course.title}</Link> / {ch.chapter.title}</p>
        <h1>{ex.title}</h1>
        <p className="meta">{ex.required ? 'Required practice' : 'Optional practice'} &middot; {isTerminal ? 'Guided terminal' : 'JavaScript, runs in your browser'}</p>
        <LessonBody body={ex.instructions} />
        {isTerminal ? (
          <TerminalLab exerciseId={ex.id} tasks={ex.steps ?? []} startStep={startStep} backHref={`/learn/${courseId}`} next={after} solutionUrl={`/api/learn/exercise/solution?id=${encodeURIComponent(ex.id)}`} />
        ) : (
          <ExerciseLab
            exerciseId={ex.id} courseId={courseId} starter={ex.starter} checks={ex.tests} hints={ex.hints}
            done={done} backHref={`/learn/${courseId}`} next={after}
          />
        )}
      </main>
    </>
  );
}
