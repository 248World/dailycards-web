import Link from 'next/link';
import { blocker } from '@/lib/learn/next-step';
import type { CourseProgress } from '@/lib/learn/progress';

/** Explains exactly what stands between the learner and a locked chapter, and links to the first thing to do. */
export default function LockedNotice({ courseId, lockedTitle, cp, what = 'chapter' }: { courseId: string; lockedTitle: string; cp: CourseProgress | null; what?: 'chapter' | 'exercise' }) {
  const b = cp ? blocker(cp) : null;
  return (
    <>
      <h1>This {what} is locked</h1>
      {b ? (
        <>
          <p className="lead">Finish “{b.chapterTitle}” to unlock “{lockedTitle}”. Here is what is left:</p>
          <ul className="plain-list">
            {b.lessonsLeft > 0 && <li>{b.lessonsLeft} {b.lessonsLeft === 1 ? 'lesson' : 'lessons'} to complete</li>}
            {b.practice.map((p) => <li key={p}>Required practice: {p}</li>)}
            {b.assessment && <li>Pass the chapter assessment</li>}
          </ul>
          <p className="locked-actions">
            <Link className="btn btn-primary" href={b.step.href}>Continue: {b.step.sub}</Link>
            <Link className="btn" href={`/learn/${courseId}`}>Course overview</Link>
          </p>
        </>
      ) : (
        <>
          <p className="lead">Finish the earlier chapters to unlock “{lockedTitle}”. Your progress is saved.</p>
          <p className="locked-actions"><Link className="btn btn-primary" href={`/learn/${courseId}`}>Back to the course</Link></p>
        </>
      )}
    </>
  );
}
