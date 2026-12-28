import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ProgressBar from '@/components/ui/ProgressBar';
import { courseProgress } from '@/lib/learn/progress';
import { courseOutline } from '@/lib/learn/public';
import CertificateButton from '@/components/CertificateButton';
import { certificateFor } from '@/lib/learn/certificates';
import { currentLearner } from '@/lib/learner-session';
import { getT } from '@/lib/i18n-server';
import { localizerFor } from '@/lib/learn/localize';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ courseId: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const o = await courseOutline((await params).courseId);
  if (!o) return { title: 'Course not found', robots: { index: false } };
  return { title: `${o.course.title}`, description: o.course.description, alternates: { canonical: `/learn/${o.course.id}` }, openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'DailyCards by Varnex Solutions: Learn and apply each day.' }], title: o.course.title, description: o.course.description }, twitter: { card: 'summary_large_image', images: ['/opengraph-image'], title: o.course.title, description: o.course.description } };
}

const STATE_LABEL = { locked: 'Locked', available: 'Not started', in_progress: 'In progress', completed: 'Completed' } as const;

export default async function CoursePage({ params }: P) {
  const id = (await params).courseId;
  const { t, lang } = await getT();
  const L = await localizerFor(lang);
  const me = await currentLearner({ headers: await headers() });
  const [o, cp0] = await Promise.all([courseOutline(id), courseProgress(me?.id ?? null, id)]);
  if (!o || !cp0) notFound();
  const cp = L.progress(cp0);
  const { tech } = o;
  const course = L.course(o.course);
  const cert = cp.completed && me && !me.guest ? await certificateFor(me.id, course.id) : null;
  const started = cp.lessonsDone > 0;
  const target = cp.next ?? cp.chapters[0]?.lessons[0] ?? null;
  const level = course.difficulty[0].toUpperCase() + course.difficulty.slice(1);
  return (
    <>
      <SiteHeader />
      <main className="wrap course-page cp">
        <p className="crumbs"><Link href="/">{t('Learn')}</Link> / {tech.name}</p>
        <h1>{course.title}</h1>
        <p className="lead">{course.description}</p>

        <div className="cp-grid">
          <aside className="cp-side" aria-label={t('Course summary')}>
            {started && (
              <div className="cp-prog">
                <ProgressBar value={cp.lessonsDone} max={cp.lessonsTotal} label={t('Course progress')} />
                <p>{t('{done} of {total} lessons completed', { done: cp.lessonsDone, total: cp.lessonsTotal })}{cp.completed ? ' · ' + t('Course complete') : ''}</p>
              </div>
            )}
            {target && !cp.completed && <Link className="btn btn-primary" href={`/learn/${course.id}/${target.id}`}>{started ? t('Continue learning') : t('Start course')}</Link>}
            {cp.completed && (me && !me.guest
              ? <CertificateButton courseId={course.id} code={cert?.id} />
              : <p className="cp-note">{t('Course complete.')} <Link href={me ? '/profile' : '/login'}>{t('Create a free account')}</Link> {t('to get a certificate.')}</p>)}
            <dl className="cp-facts">
              <div><dt>{t('Level')}</dt><dd>{t(level)}</dd></div>
              <div><dt>{t('Time')}</dt><dd>{t('About {n} min', { n: course.minutes })}</dd></div>
              <div><dt>{t('Chapters')}</dt><dd>{cp.chapters.length}</dd></div>
              <div><dt>{t('Lessons')}</dt><dd>{cp.lessonsTotal}</dd></div>
            </dl>
          </aside>

          <div className="cp-main">
            {course.objectives.length > 0 && (
              <section>
                <h2 className="cp-h">{t('What you will learn')}</h2>
                <ul className="plain-list">{course.objectives.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            )}

            <section>
              <h2 className="cp-h">{t('Chapters')}</h2>
              <ol className="cp-chapters">
                {cp.chapters.map(({ chapter, lessons, exercises, state, progress, assessmentPct }, i) => (
                  <li key={chapter.id} className={`cp-ch cp-ch-${state}`}>
                    <div className="cp-ch-head">
                      <h3><span className="cp-no">{i + 1}.</span> {chapter.title}</h3>
                      <span className="cp-state">{t(STATE_LABEL[state])}{state !== 'locked' && ' · ' + t('{done} of {total} lessons', { done: progress.lessonsDone, total: progress.lessonsTotal })}</span>
                    </div>
                    <p className="cp-desc">{chapter.description}</p>
                    {state === 'locked'
                      ? <p className="cp-note">{t('Complete the previous chapter to unlock this one.')}</p>
                      : (
                        <ol className="cp-lessons">
                          {lessons.map((l) => (
                            <li key={l.id}><Link href={`/learn/${course.id}/${l.id}`}>{l.title}</Link>{l.done && <span className="cp-done">{t('Done')}</span>}</li>
                          ))}
                        </ol>
                      )}
                    {state !== 'locked' && exercises.length > 0 && (
                      <div className="cp-extra">
                        <h4>{t('Practice')}</h4>
                        <ul className="cp-lessons">
                          {exercises.map((x) => (
                            <li key={x.id}><Link href={`/learn/${course.id}/lab/${x.id}`}>{x.title}</Link><span className="cp-done">{x.done ? t('Done') : x.required ? t('Required') : t('Optional')}</span></li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {state !== 'locked' && chapter.hasAssessment && (
                      <div className="cp-extra">
                        <h4>{t('Assessment')}</h4>
                        {assessmentPct !== null && <p className="cp-note">{t('Passed with {pct}%.', { pct: assessmentPct })}</p>}
                        {progress.lessonsDone < progress.lessonsTotal
                          ? <p className="cp-note">{t('Finish every lesson to unlock the chapter assessment.')}</p>
                          : progress.exercisesDone < progress.exercisesTotal
                            ? <p className="cp-note">{t('Complete the required practice exercises to unlock the chapter assessment.')}</p>
                            : <Link className={assessmentPct !== null ? 'btn btn-sm' : 'btn btn-sm btn-accent'} href={`/learn/${course.id}/assessment/${chapter.id}`}>{assessmentPct !== null ? t('Practise again') : t('Start assessment')}</Link>}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
