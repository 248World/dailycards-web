'use client';
import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api } from '@/lib/client-account';
import PasswordField from '@/components/PasswordField';
import ThemeToggle from '@/components/ThemeToggle';

function Form() {
  const router = useRouter();
  const token = useSearchParams().get('token') ?? '';
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(''); setBusy(true);
    const r = await api('/api/learner/reset', 'POST', { token, password });
    setBusy(false);
    if (!r.ok) return setMsg(r.data.error || 'Something went wrong.');
    router.replace('/');
    router.refresh();
  }

  return (
    <main className="auth">
      <div className="auth-card">
        <div className="auth-top"><Link href="/" className="logo"><span className="dot" aria-hidden="true" />DailyCards</Link><ThemeToggle /></div>
        <h1>Choose a new password</h1>
        <p className="sub">Use at least 10 characters.</p>
        <form className="form" onSubmit={submit}>
          <PasswordField label="New password" value={password} onChange={setPassword} minLength={10} autoComplete="new-password" />
          <div className="form-msg" aria-live="polite">{msg && <p className="msg-error" role="alert">{msg}</p>}</div>
          <button className="btn btn-primary" disabled={busy || !token}>Save new password</button>
        </form>
        {!token && <p className="msg-error">This link is missing its token. <Link href="/login">Request a new one</Link>.</p>}
      </div>
    </main>
  );
}

export default function ResetPage() {
  return <Suspense><Form /></Suspense>;
}
