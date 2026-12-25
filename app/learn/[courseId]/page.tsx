import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ProgressBar from '@/components/ui/ProgressBar';
import { courseProgress } from '@/lib/learn/progress';
import { courseOutline } from '@/lib/learn/public';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ courseId: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const o = await courseOutline((await params).courseId);
  if (!o) return { title: 'Course not found', robots: { index: false } };
  return { title: `${o.course.title}`, description: o.course.description, alternates: { canonical: `/learn/${o.course.id}` }, openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'DailyCards by Varnex Solutions: Learn and apply each day.' }], title: o.course.title, description: o.course.description }, twitter: { card: 'summary_large_image', images: ['/opengraph-image'], title: o.course.title, description: o.course.description } };
}

const STATE_LABEL = { locked: 'Locked', available: 'Available', in_progress: 'In progress', completed: 'Completed' } as const;

export default async function CoursePage({ params }: P) {
  const id = (await params).courseId;
  const me = await currentLearner({ headers: await headers() });
  const [o, cp] = await Promise.all([courseOutline(id), courseProgress(me?.id ?? null, id)]);
  if (!o || !cp) notFound();
  const { course, tech } = o;
  const started = cp.lessonsDone > 0;
  const target = cp.next ?? cp.chapters[0]?.lessons[0] ?? null;
  return (
    <>
      <SiteHeader />
      <main className="wrap course-page">
        <p className="crumbs"><Link href="/">Learn</Link> / {tech.name}</p>
        <h1>{course.title}</h1>
        <p className="lead">{course.description}</p>
        <p className="meta">{course.difficulty[0].toUpperCase() + course.difficulty.slice(1)} &middot; about {course.minutes} min &middot; {cp.chapters.length} chapters &middot; {cp.lessonsTotal} lessons</p>
        {started && (
          <div className="course-progress">
            <ProgressBar value={cp.lessonsDone} max={cp.lessonsTotal} label="Course progress" />
            <p className="meta">{cp.lessonsDone} of {cp.lessonsTotal} lessons completed{cp.completed ? ' · Course complete' : ''}</p>
          </div>
        )}
        {target && !cp.completed && <Link className="btn btn-primary" href={`/learn/${course.id}/${target.id}`}>{started ? 'Continue learning' : 'Start course'}</Link>}

        {course.objectives.length > 0 && (
          <section>
            <h2 className="section-h">What you will learn</h2>
            <ul className="checks">{course.objectives.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        )}

        <section>
          <h2 className="section-h">Chapters</h2>
          <ol className="chapters">
            {cp.chapters.map(({ chapter, lessons, exercises, state, progress, assessmentPct }, i) => (
              <li key={chapter.id} className={`chapter chapter-${state}`}>
                <div className="chapter-n" aria-hidden="true">{state === 'completed' ? '✓' : String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{chapter.title} <span className={`state state-${state}`}>{STATE_LABEL[state]}</span></h3>
                  <p>{chapter.description}</p>
                  {state === 'locked'
                    ? <p className="muted">Complete the previous chapter to unlock this one.</p>
                    : (
                      <ol className="lesson-list">
                        {lessons.map((l) => (
                          <li key={l.id} className={l.done ? 'done' : ''}>
                            <Link href={`/learn/${course.id}/${l.id}`}>{l.title}</Link>{l.done && <span className="sr-only"> (completed)</span>}
                          </li>
                        ))}
                      </ol>
                    )}
                  {state !== 'locked' && exercises.length > 0 && (
                    <div className="practice">
                      <h4>Practice</h4>
                      <ul className="lesson-list">
                        {exercises.map((x) => (
                          <li key={x.id} className={x.done ? 'done' : ''}>
                            <Link href={`/learn/${course.id}/lab/${x.id}`}>{x.title}</Link>
                            <span className="muted"> {x.required ? '(required)' : '(optional)'}</span>{x.done && <span className="sr-only"> (completed)</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {state !== 'locked' && chapter.hasAssessment && (
                    <div className="assess-row">
                      {assessmentPct !== null && <span className="state state-completed">Assessment passed · {assessmentPct}%</span>}
                      {progress.lessonsDone < progress.lessonsTotal
                        ? <span className="muted">Finish every lesson to unlock the chapter assessment.</span>
                        : progress.exercisesDone < progress.exercisesTotal
                          ? <span className="muted">Complete the required practice exercises to unlock the chapter assessment.</span>
                          : <Link className={assessmentPct !== null ? 'btn' : 'btn btn-accent'} href={`/learn/${course.id}/assessment/${chapter.id}`}>{assessmentPct !== null ? 'Practise again' : 'Start Assessment'}</Link>}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
