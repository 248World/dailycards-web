'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import CodeRunner, { type Check } from '@/components/CodeRunner';
import { api } from '@/lib/client-account';

type Props = { exerciseId: string; courseId: string; starter: string; checks: Check[]; hints: string[]; done: boolean; backHref: string; next: { href: string; label: string; sub: string } };

/** Runs the exercise in the sandbox and, when every test passes, asks the server to record it. Creates a free-player session if needed. */
export default function ExerciseLab({ exerciseId, courseId, starter, checks, hints, done, backHref, next }: Props) {
  const router = useRouter();
  const [isDone, setDone] = useState(done);
  const [msg, setMsg] = useState('');

  async function onPass() {
    if (isDone) return;
    let r = await api('/api/learn/exercise/complete', 'POST', { exerciseId });
    if (r.status === 401) { await api('/api/learner/guest', 'POST'); r = await api('/api/learn/exercise/complete', 'POST', { exerciseId }); }
    if (!r.ok) return setMsg(r.data.error || 'Your tests passed, but we could not save your progress. Try again.');
    setDone(true);
    setMsg(r.data.unlockedChapter ? `Chapter complete. “${r.data.unlockedChapter}” is now unlocked.` : r.data.chapterCompleted ? 'Chapter complete.' : 'Exercise complete. Progress saved.');
    router.refresh();
  }

  return (
    <>
      {isDone && <p className="msg-ok" role="status">Exercise completed</p>}
      <CodeRunner starter={starter} checks={checks} hints={hints} onPass={onPass} passed={isDone} solutionUrl={`/api/learn/exercise/solution?id=${encodeURIComponent(exerciseId)}`} storageKey={`dc:lab:${courseId}:${exerciseId}`} />
      {msg && <p className="msg-ok" role="status">{msg}</p>}
      <p className="lab-next">
        {isDone && <Link className="btn btn-primary" href={next.href}>{next.label}: {next.sub}</Link>}
        <Link className={isDone ? 'linkbtn' : 'btn'} href={backHref}>Back to the course</Link>
      </p>
    </>
  );
}
