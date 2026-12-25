import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CompleteButton from '@/components/CompleteButton';
import LessonBody from '@/components/LessonBody';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { readingMinutes } from '@/lib/learn/markdown';
import { courseProgress, lessonAccess } from '@/lib/learn/progress';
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
          <h1>This chapter is locked</h1>
          <p className="lead">Finish the chapters before “{chapter.title}” to unlock it. Your progress is saved on your account.</p>
          <Link className="btn btn-primary" href={`/learn/${course.id}`}>Back to the course</Link>
        </main>
      <SiteFooter />
      </>
    );
  }

  const cp = await courseProgress(me?.id ?? null, courseId);
  const done = !!cp?.chapters.flatMap((c) => c.lessons).find((l) => l.id === lessonId)?.done;
  // Offer "next" only where the learner can actually go, so the button never leads to a locked page.
  const nextOpen = next && cp?.chapters.find((c) => c.lessons.some((l) => l.id === next.id))?.state !== 'locked'
    ? `/learn/${course.id}/${next.id}` : null;
  return (
    <>
      <SiteHeader />
      <main className="lesson">
        <p className="crumbs"><Link href="/">Learn</Link> / <Link href={`/learn/${course.id}`}>{course.title}</Link> / {chapter.title}</p>
        <h1>{lesson.title}</h1>
        <p className="meta">Lesson {p.index + 1} of {p.total} &middot; {readingMinutes(lesson.body)} min read</p>
        <LessonBody body={lesson.body} />
        <CompleteButton ticket={sessionSecret() ? makeTicket(sessionSecret()!, lesson.id) : ''} lessonId={lesson.id} courseId={course.id} done={done} nextHref={nextOpen} />
        <nav className="lesson-nav" aria-label="Lesson navigation">
          {prev ? <Link className="btn" href={`/learn/${course.id}/${prev.id}`}>&larr; {prev.title}</Link> : <span />}
          {nextOpen
            ? <Link className="btn" href={nextOpen}>Next: {next!.title}</Link>
            : <Link className="btn" href={`/learn/${course.id}`}>Back to course</Link>}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
