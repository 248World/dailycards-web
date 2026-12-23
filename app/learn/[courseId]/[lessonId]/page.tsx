import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LessonBody from '@/components/LessonBody';
import SiteHeader from '@/components/SiteHeader';
import { lessonPage } from '@/lib/learn/public';
import { readingMinutes } from '@/lib/learn/markdown';

export const revalidate = 60;
type P = { params: Promise<{ courseId: string; lessonId: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { courseId, lessonId } = await params;
  const p = await lessonPage(lessonId);
  if (!p || p.course.id !== courseId) return { title: 'Lesson not found', robots: { index: false } };
  return { title: `${p.lesson.title} | ${p.course.title}`, description: p.lesson.summary || p.course.description };
}

export default async function LessonPage({ params }: P) {
  const { courseId, lessonId } = await params;
  const p = await lessonPage(lessonId);
  // The URL must match the lesson's real course, so a mismatched address never shows content.
  if (!p || p.course.id !== courseId) notFound();
  const { lesson, chapter, course, prev, next } = p;
  return (
    <>
      <SiteHeader />
      <main className="lesson">
        <p className="crumbs"><Link href="/">Learn</Link> / <Link href={`/learn/${course.id}`}>{course.title}</Link> / {chapter.title}</p>
        <h1>{lesson.title}</h1>
        <p className="meta">Lesson {p.index + 1} of {p.total} &middot; {readingMinutes(lesson.body)} min read</p>
        <LessonBody body={lesson.body} />
        <nav className="lesson-nav" aria-label="Lesson navigation">
          {prev ? <Link className="btn" href={`/learn/${course.id}/${prev.id}`}>&larr; {prev.title}</Link> : <span />}
          {next
            ? <Link className="btn btn-primary" href={`/learn/${course.id}/${next.id}`}>Next: {next.title}</Link>
            : <Link className="btn btn-primary" href={`/learn/${course.id}`}>Back to course</Link>}
        </nav>
      </main>
    </>
  );
}
