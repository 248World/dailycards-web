import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import ExerciseLab from '@/components/ExerciseLab';
import TerminalLab from '@/components/TerminalLab';
import LessonBody from '@/components/LessonBody';
import LockedNotice from '@/components/LockedNotice';
import Classroom from '@/components/classroom/Classroom';
import SiteHeader from '@/components/SiteHeader';
import { outlineChapters } from '@/lib/learn/classroom-data';
import { exercises, forLearner } from '@/lib/learn/exercises';
import { courseProgress, exerciseDone, terminalStep } from '@/lib/learn/progress';
import { stepAfterExercise } from '@/lib/learn/next-step';
import { courseOutline } from '@/lib/learn/public';
import { currentLearner } from '@/lib/learner-session';
import { getT } from '@/lib/i18n-server';
import { localizerFor } from '@/lib/learn/localize';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ courseId: string; exerciseId: string }> };

export const metadata: Metadata = { title: 'Practice', robots: { index: false, follow: false } };

export default async function LabPage({ params }: P) {
  const { courseId, exerciseId } = await params;
  const { t, lang } = await getT();
  const L = await localizerFor(lang);
  const o = await courseOutline(courseId);
  const stored = await exercises.get(exerciseId);
  const raw = stored && L.exercise(stored);
  if (!o || !raw || raw.status !== 'published' || !o.outline.some((x) => x.chapter.id === raw.chapterId)) notFound();
  const me = await currentLearner({ headers: await headers() });
  const cp = await courseProgress(me?.id ?? null, courseId).then((x) => (x ? L.progress(x) : x));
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
    <Classroom
      data={{
        courseId, courseTitle: L.course(o.course).title, tech: o.tech.name, lessonId: '', lessonTitle: ex.title, chapterTitle: ch.chapter.title,
        lessonsDone: cp.lessonsDone, lessonsTotal: cp.lessonsTotal, lessonNo: 0, lessonCount: cp.lessonsTotal,
        chapters: outlineChapters(cp, courseId, raw.chapterId, null), kind: 'exercise', activeId: ex.id, whereLabel: 'Practice',
      }}
    >
      <article className="cr-article cr-wide lab-page">
        <header className="cr-head">
          <p className="cr-kicker">{ch.chapter.title}</p>
          <h1>{ex.title}</h1>
          <p className="cr-meta"><span>{ex.required ? t('Required practice') : t('Optional practice')}</span><span>{isTerminal ? t('Guided terminal') : ex.language === 'python' ? t('Python, runs in your browser') : ex.language === 'web' ? t('HTML, CSS and JavaScript, runs in your browser') : t('JavaScript, runs in your browser')}</span>{done && <span className="state state-completed">{t('Completed')}</span>}</p>
        </header>
        <div className="cr-content"><LessonBody body={ex.instructions} /></div>
        {isTerminal ? (
          <TerminalLab exerciseId={ex.id} tasks={ex.steps ?? []} startStep={startStep} backHref={`/learn/${courseId}`} next={after} solutionUrl={`/api/learn/exercise/solution?id=${encodeURIComponent(ex.id)}`} />
        ) : (
          <ExerciseLab
            exerciseId={ex.id} courseId={courseId} language={ex.language} starter={ex.starter} checks={ex.tests} hints={ex.hints}
            done={done} backHref={`/learn/${courseId}`} next={after}
          />
        )}
      </article>
    </Classroom>
  );
}
