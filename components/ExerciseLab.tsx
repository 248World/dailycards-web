'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import CodeRunner, { type Check } from '@/components/CodeRunner';
import { api } from '@/lib/client-account';
import { useT } from './I18n';

type Props = { exerciseId: string; courseId: string; language?: 'javascript' | 'python' | 'web'; starter: string; checks: Check[]; hints: string[]; done: boolean; backHref: string; next: { href: string; label: string; sub: string } };

/** Runs the exercise in the sandbox and, when every test passes, asks the server to record it. Creates a free-player session if needed. */
export default function ExerciseLab({ exerciseId, courseId, language, starter, checks, hints, done, backHref, next }: Props) {
  const router = useRouter();
  const { t } = useT();
  const [isDone, setDone] = useState(done);
  const [msg, setMsg] = useState('');

  async function onPass() {
    if (isDone) return;
    let r = await api('/api/learn/exercise/complete', 'POST', { exerciseId });
    if (r.status === 401) { await api('/api/learner/guest', 'POST'); r = await api('/api/learn/exercise/complete', 'POST', { exerciseId }); }
    if (!r.ok) return setMsg(r.data.error || t('Your tests passed, but we could not save your progress. Try again.'));
    setDone(true);
    setMsg(r.data.unlockedChapter ? t('Chapter complete. “{title}” is now unlocked.', { title: r.data.unlockedChapter }) : r.data.chapterCompleted ? t('Chapter complete.') : t('Exercise complete. Progress saved.'));
    router.refresh();
  }

  return (
    <>
      {isDone && <p className="msg-ok" role="status">{t('Exercise completed')}</p>}
      <CodeRunner language={language} starter={starter} checks={checks} hints={hints} onPass={onPass} passed={isDone} solutionUrl={`/api/learn/exercise/solution?id=${encodeURIComponent(exerciseId)}`} storageKey={`dc:lab:${courseId}:${exerciseId}`} />
      {msg && <p className="msg-ok" role="status">{msg}</p>}
      <p className="lab-next">
        {isDone && <Link className="btn btn-primary" href={next.href}>{t('{label}: {title}', { label: t(next.label), title: t(next.sub) })}</Link>}
        <Link className={isDone ? 'linkbtn' : 'btn'} href={backHref}>{t('Back to the course')}</Link>
      </p>
    </>
  );
}
