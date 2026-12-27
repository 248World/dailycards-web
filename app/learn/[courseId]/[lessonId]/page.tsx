import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Classroom from '@/components/classroom/Classroom';
import LessonDock from '@/components/classroom/LessonDock';
import type { ClassroomData, OutlineChapter, PanelData } from '@/components/classroom/types';
import LessonBody from '@/components/LessonBody';
import LockedNotice from '@/components/LockedNotice';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { lessonFacts, readingMinutes } from '@/lib/learn/markdown';
import { courseProgress, lessonAccess } from '@/lib/learn/progress';
import { stepAfterLesson } from '@/lib/learn/next-step';
import { lessonPage } from '@/lib/learn/public';
import { currentLearner } from '@/lib/learner-session';
import { makeTicket } from '@/lib/learn/ticket';
import { sessionSecret } from '@/lib/secret';

// Rendered per request: whether a chapter is unlocked depends on who is asking.
export const dynamic = 'force-dynamic';
type P = { params: Promise<{ courseId: string; lessonId: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { courseId, lessonId } = await params;
  const p = await lessonPage(lessonId);
  if (!p || p.course.id !== courseId) return { title: 'Lesson not found', robots: { index: false } };
  const title = `${p.lesson.title} | ${p.course.title}`, description = p.lesson.summary || p.course.description;
  return { title, description, alternates: { canonical: `/learn/${p.course.id}/${p.lesson.id}` }, openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'DailyCards by Varnex Solutions: Learn and apply each day.' }], title, description, type: 'article' }, twitter: { card: 'summary_large_image', images: ['/opengraph-image'], title, description } };
}

export default async function LessonPage({ params }: P) {
  const { courseId, lessonId } = await params;
  const p = await lessonPage(lessonId);
  // The URL must match the lesson's real course, so a mismatched address never shows content.
  if (!p || p.course.id !== courseId) notFound();
  const me = await currentLearner({ headers: await headers() });
  const access = await lessonAccess(me?.id ?? null, courseId, lessonId);
  const { lesson, chapter, course, prev, next } = p;

  if (access !== 'open') {
    // Nothing from the lesson is sent for a locked chapter, only its position in the course.
    return (
      <>
        <SiteHeader />
        <main className="lesson">
          <meta name="robots" content="noindex" />
          <p className="crumbs"><Link href="/">Learn</Link> / <Link href={`/learn/${course.id}`}>{course.title}</Link></p>
          <LockedNotice courseId={course.id} lockedTitle={chapter.title} cp={await courseProgress(me?.id ?? null, courseId)} />
        </main>
      <SiteFooter />
      </>
    );
  }

  const cp = await courseProgress(me?.id ?? null, courseId);
  const ci = cp?.chapters.findIndex((c) => c.lessons.some((l) => l.id === lessonId)) ?? -1;
  if (!cp || ci < 0) notFound();
  const cv = cp.chapters[ci];
  const done = !!cv.lessons.find((l) => l.id === lessonId)?.done;
  // What to do after this lesson: the next lesson, then the chapter's required practice and assessment, then the next chapter.
  const step = stepAfterLesson(cp, lessonId);
  // A step that needs this lesson finished first (assessment, next chapter) points at the course page until it is.
  const needsThis = !done && (step.kind === 'assessment' || step.label === 'Next chapter');
  const nextAction = needsThis ? { href: `/learn/${course.id}`, label: step.label, sub: 'Mark this lesson complete first' } : { href: step.href, label: step.label, sub: step.sub };
  const completeNext = step.kind === 'course' ? null : step.href;

  const data: ClassroomData = {
    courseId: course.id, courseTitle: course.title, tech: p.tech.name, lessonId, lessonTitle: lesson.title, chapterTitle: chapter.title,
    lessonsDone: cp.lessonsDone, lessonsTotal: cp.lessonsTotal, lessonNo: p.index + 1, lessonCount: p.total,
    chapters: cp.chapters.map((c, i): OutlineChapter => {
      const ready = !!c.chapter.hasAssessment && c.progress.lessonsDone >= c.progress.lessonsTotal && c.progress.exercisesDone >= c.progress.exercisesTotal;
      return {
        id: c.chapter.id, title: c.chapter.title, n: i + 1, state: c.state, current: i === ci,
        done: c.lessons.filter((l) => l.done).length, total: c.lessons.length,
        // A locked chapter sends no lesson titles and no practice, only how many lessons it has.
        lessons: c.lessons.map((l) => ({ id: l.id, title: c.state === 'locked' ? null : l.title, done: c.state === 'locked' ? false : l.done, current: l.id === lessonId })),
        exercises: c.state === 'locked' ? [] : c.exercises,
        assessment: c.state === 'locked' || !c.chapter.hasAssessment ? null
          : { status: c.assessmentPct !== null ? 'passed' : ready ? 'ready' : 'waiting', pct: c.assessmentPct, href: `/learn/${course.id}/assessment/${c.chapter.id}` },
      };
    }),
  };
  const facts = lessonFacts(lesson.body);
  const panel: PanelData = {
    done, chapterDone: cv.lessons.filter((l) => l.done).length, chapterTotal: cv.lessons.length, objectives: chapter.objectives,
    sections: facts.sections, concepts: facts.concepts, resources: facts.resources,
  };
  const inChapter = cv.lessons.findIndex((l) => l.id === lessonId) + 1;

  return (
    <Classroom
      data={data}
      panel={panel}
      dock={<LessonDock ticket={sessionSecret() ? makeTicket(sessionSecret()!, lesson.id) : ''} lessonId={lesson.id} courseId={course.id} done={done} completeNext={completeNext}
        prev={prev ? { href: `/learn/${course.id}/${prev.id}`, title: prev.title } : null} next={nextAction} lessonsDone={cp.lessonsDone} lessonsTotal={cp.lessonsTotal} />}
    >
      <article className="cr-article">
        <header className="cr-head">
          <p className="cr-kicker">Chapter {ci + 1}, lesson {inChapter} of {cv.lessons.length}</p>
          <h1>{lesson.title}</h1>
          {lesson.summary && <p className="cr-lead">{lesson.summary}</p>}
          <p className="cr-meta">
            <span>{readingMinutes(lesson.body)} min read</span>
            <span>Lesson {p.index + 1} of {p.total}</span>
            {done && <span className="state state-completed">Completed</span>}
          </p>
        </header>
        <div className="cr-content"><LessonBody body={lesson.body} /></div>
      </article>
    </Classroom>
  );
}
