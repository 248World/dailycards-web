'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api } from '@/lib/client-account';
import { useT } from './I18n';

type Props = { ticket?: string; lessonId: string; courseId: string; done: boolean; nextHref: string | null; variant?: 'dock' };

/** Marks the lesson complete on the server, then moves on. Creates a free-player session first if the visitor has none. */
export default function CompleteButton({ ticket = '', lessonId, courseId, done, nextHref, variant }: Props) {
  const router = useRouter();
  const { t } = useT();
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
    if (!r.ok) return setMsg(r.data.error || t('Could not save your progress.'));
    setDone(true);
    if (r.data.unlockedChapter) setMsg(t('Chapter complete. “{title}” is now unlocked.', { title: r.data.unlockedChapter }));
    else if (r.data.courseCompleted) setMsg(t('Course complete. Well done!'));
    router.refresh();
    if (nextHref && !r.data.unlockedChapter && !r.data.courseCompleted) router.push(nextHref);
  }

  return (
    <div className={variant === 'dock' ? 'complete complete-dock' : 'complete'}>
      {isDone
        ? <p className="msg-ok cr-done" role="status">{variant === 'dock' ? t('Completed') : t('Lesson completed')}</p>
        : <button className="btn btn-accent" onClick={complete} disabled={busy}>{busy ? t('Saving…') : variant === 'dock' ? (nextHref ? t('Mark complete & continue') : t('Mark as completed')) : (nextHref ? t('Complete and continue') : t('Complete lesson'))}</button>}
      {msg && <p className="msg-ok cr-msg" role="status">{msg}</p>}
      <span hidden data-course={courseId} />
    </div>
  );
}
