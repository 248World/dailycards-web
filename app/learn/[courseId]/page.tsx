import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import { courseOutline } from '@/lib/learn/public';

export const revalidate = 60;
type P = { params: Promise<{ courseId: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const o = await courseOutline((await params).courseId);
  if (!o) return { title: 'Course not found', robots: { index: false } };
  return { title: `${o.course.title} | DailyCards`, description: o.course.description, openGraph: { title: o.course.title, description: o.course.description } };
}

export default async function CoursePage({ params }: P) {
  const o = await courseOutline((await params).courseId);
  if (!o) notFound();
  const { course, tech, outline } = o;
  const first = outline.flatMap((x) => x.lessons)[0];
  const count = outline.reduce((n, x) => n + x.lessons.length, 0);
  return (
    <>
      <SiteHeader />
      <main className="wrap course-page">
        <p className="crumbs"><Link href="/">Learn</Link> / {tech.name}</p>
        <h1>{course.title}</h1>
        <p className="lead">{course.description}</p>
        <p className="meta">{course.difficulty[0].toUpperCase() + course.difficulty.slice(1)} &middot; about {course.minutes} min &middot; {outline.length} chapters &middot; {count} lessons</p>
        {first && <Link className="btn btn-primary" href={`/learn/${course.id}/${first.id}`}>Start course</Link>}

        {course.objectives.length > 0 && (
          <section>
            <h2 className="section-h">What you will learn</h2>
            <ul className="checks">{course.objectives.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        )}

        <section>
          <h2 className="section-h">Chapters</h2>
          <ol className="chapters">
            {outline.map(({ chapter, lessons }, i) => (
              <li key={chapter.id} className="chapter">
                <div className="chapter-n" aria-hidden="true">{i + 1}</div>
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.description}</p>
                  <ol className="lesson-list">
                    {lessons.map((l) => <li key={l.id}><Link href={`/learn/${course.id}/${l.id}`}>{l.title}</Link></li>)}
                  </ol>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
