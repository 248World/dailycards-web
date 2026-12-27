import Link from 'next/link';
import CompleteButton from '@/components/CompleteButton';
import Icon from './icons';

export type DockProps = {
  ticket: string; lessonId: string; courseId: string; done: boolean; completeNext: string | null;
  prev: { href: string; title: string } | null;
  next: { href: string; label: string; sub: string };
  lessonsDone: number; lessonsTotal: number;
};

/** Previous, mark as completed, next, and progress through the course. It stays at the bottom of the screen while the lesson scrolls. */
export default function LessonDock(p: DockProps) {
  const pct = p.lessonsTotal ? Math.round((p.lessonsDone / p.lessonsTotal) * 100) : 0;
  return (
    <nav className="cr-dock" aria-label="Lesson navigation">
      <div className="cr-dock-bar" role="progressbar" aria-label="Course progress" aria-valuemin={0} aria-valuemax={p.lessonsTotal} aria-valuenow={p.lessonsDone}><span style={{ width: `${pct}%` }} /></div>
      <div className="cr-dock-in">
        {p.prev
          ? <Link className="btn cr-dock-b cr-dock-prev" href={p.prev.href} rel="prev"><Icon n="left" /><span className="cr-dock-t"><small>Previous</small><span>{p.prev.title}</span></span></Link>
          : <span className="cr-dock-b cr-dock-gap" aria-hidden="true" />}
        <div className="cr-dock-mid">
          <p className="cr-dock-prog">{p.lessonsDone} of {p.lessonsTotal} lessons &middot; {pct}%</p>
          <CompleteButton key={p.lessonId} variant="dock" ticket={p.ticket} lessonId={p.lessonId} courseId={p.courseId} done={p.done} nextHref={p.completeNext} />
        </div>
        <Link className="btn cr-dock-b cr-dock-next" href={p.next.href} rel="next"><span className="cr-dock-t"><small>{p.next.label}</small><span>{p.next.sub}</span></span><Icon n="right" /></Link>
      </div>
    </nav>
  );
}
