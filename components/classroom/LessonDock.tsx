import Link from 'next/link';
import CompleteButton from '@/components/CompleteButton';
import { getT } from '@/lib/i18n-server';

export type DockProps = {
  ticket: string; lessonId: string; courseId: string; done: boolean; completeNext: string | null;
  prev: { href: string; title: string } | null;
  next: { href: string; label: string; sub: string };
  lessonsDone: number; lessonsTotal: number;
};

/** Previous, mark as completed, next, and progress through the course. It stays at the bottom of the screen while the lesson scrolls. */
export default async function LessonDock(p: DockProps) {
  const { t } = await getT();
  const pct = p.lessonsTotal ? Math.round((p.lessonsDone / p.lessonsTotal) * 100) : 0;
  return (
    <nav className="cr-dock" aria-label={t('Lesson navigation')}>
      <div className="cr-dock-bar" role="progressbar" aria-label={t('Course progress')} aria-valuemin={0} aria-valuemax={p.lessonsTotal} aria-valuenow={p.lessonsDone}><span style={{ width: `${pct}%` }} /></div>
      <div className="cr-dock-in">
        {p.prev
          ? <Link className="btn cr-dock-b cr-dock-prev" href={p.prev.href} rel="prev"><span className="cr-dock-t"><small>{t('Previous')}</small><span>{p.prev.title}</span></span></Link>
          : <span className="cr-dock-b cr-dock-gap" aria-hidden="true" />}
        <div className="cr-dock-mid">
          <p className="cr-dock-prog">{t('{done} of {total} lessons · {pct}%', { done: p.lessonsDone, total: p.lessonsTotal, pct })}</p>
          <CompleteButton key={p.lessonId} variant="dock" ticket={p.ticket} lessonId={p.lessonId} courseId={p.courseId} done={p.done} nextHref={p.completeNext} />
        </div>
        <Link className="btn cr-dock-b cr-dock-next" href={p.next.href} rel="next"><span className="cr-dock-t"><small>{t(p.next.label)}</small><span>{t(p.next.sub)}</span></span></Link>
      </div>
    </nav>
  );
}
