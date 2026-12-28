'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api } from '@/lib/client-account';
import { useT } from './I18n';

/** Asks the server for this learner's certificate (it checks the course is finished) and opens it. */
export default function CertificateButton({ courseId, code }: { courseId: string; code?: string }) {
  const { t } = useT();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  async function go() {
    if (code) return router.push(`/certificate/${code}`);
    setBusy(true); setMsg('');
    const r = await api('/api/learn/certificate', 'POST', { courseId });
    setBusy(false);
    if (!r.ok) return setMsg(r.data.error || t('Could not create the certificate. Try again.'));
    router.push(`/certificate/${r.data.code}`);
  }
  return (
    <>
      <button type="button" className="btn btn-primary" onClick={go} disabled={busy}>{busy ? t('Saving…') : t('View your certificate')}</button>
      {msg && <p className="msg-error" role="alert">{msg}</p>}
    </>
  );
}
