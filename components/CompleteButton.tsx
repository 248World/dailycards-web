'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api } from '@/lib/client-account';

type Props = { ticket?: string; lessonId: string; courseId: string; done: boolean; nextHref: string | null; variant?: 'dock' };

/** Marks the lesson complete on the server, then moves on. Creates a free-player session first if the visitor has none. */
export default function CompleteButton({ ticket = '', lessonId, courseId, done, nextHref, variant }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [isDone, setDone] = useState(done);

  async function complete() {
    setBusy(true); setMsg('');
    let r = await api('/api/learn/complete', 'POST', { lessonId, ticket });
    if (r.status === 401) {
      await api('/api/learner/guest', 'POST');
      r = await api('/api/learn/complete', 'POST', { lessonId, ticket });
    }
    setBusy(false);
    if (!r.ok) return setMsg(r.data.error || 'Could not save your progress.');
    setDone(true);
    if (r.data.unlockedChapter) setMsg(`Chapter complete. “${r.data.unlockedChapter}” is now unlocked.`);
    else if (r.data.courseCompleted) setMsg('Course complete. Well done!');
    router.refresh();
    if (nextHref && !r.data.unlockedChapter && !r.data.courseCompleted) router.push(nextHref);
  }

  return (
    <div className={variant === 'dock' ? 'complete complete-dock' : 'complete'}>
      {isDone
        ? <p className="msg-ok cr-done" role="status">{variant === 'dock' ? 'Completed' : 'Lesson completed'}</p>
        : <button className="btn btn-accent" onClick={complete} disabled={busy}>{busy ? 'Saving…' : variant === 'dock' ? (nextHref ? 'Mark complete & continue' : 'Mark as completed') : (nextHref ? 'Complete and continue' : 'Complete lesson')}</button>}
      {msg && <p className="msg-ok cr-msg" role="status">{msg}</p>}
      <span hidden data-course={courseId} />
    </div>
  );
}
