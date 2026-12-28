import Link from 'next/link';
import { blocker } from '@/lib/learn/next-step';
import type { CourseProgress } from '@/lib/learn/progress';
import { getT } from '@/lib/i18n-server';

/** Explains exactly what stands between the learner and a locked chapter, and links to the first thing to do. */
export default async function LockedNotice({ courseId, lockedTitle, cp, what = 'chapter' }: { courseId: string; lockedTitle: string; cp: CourseProgress | null; what?: 'chapter' | 'exercise' }) {
  const { t } = await getT();
  const b = cp ? blocker(cp) : null;
  return (
    <>
      <h1>{what === 'exercise' ? t('This exercise is locked') : t('This chapter is locked')}</h1>
      {b ? (
        <>
          <p className="lead">{t('Finish “{a}” to unlock “{b}”. Here is what is left:', { a: b.chapterTitle, b: lockedTitle })}</p>
          <ul className="plain-list">
            {b.lessonsLeft > 0 && <li>{t(b.lessonsLeft === 1 ? '1 lesson to complete' : '{n} lessons to complete', { n: b.lessonsLeft })}</li>}
            {b.practice.map((p) => <li key={p}>{t('Required practice: {title}', { title: p })}</li>)}
            {b.assessment && <li>{t('Pass the chapter assessment')}</li>}
          </ul>
          <p className="locked-actions">
            <Link className="btn btn-primary" href={b.step.href}>{t('Continue: {title}', { title: t(b.step.sub) })}</Link>
            <Link className="btn" href={`/learn/${courseId}`}>{t('Course overview')}</Link>
          </p>
        </>
      ) : (
        <>
          <p className="lead">{t('Finish the earlier chapters to unlock “{title}”. Your progress is saved.', { title: lockedTitle })}</p>
          <p className="locked-actions"><Link className="btn btn-primary" href={`/learn/${courseId}`}>{t('Back to the course')}</Link></p>
        </>
      )}
    </>
  );
}
