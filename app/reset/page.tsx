'use client';
import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api } from '@/lib/client-account';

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
    router.push('/profile');
  }

  return (
    <main className="auth">
      <div className="auth-card">
        <Link href="/" className="logo" style={{ marginBottom: 24 }}><span className="dot" aria-hidden="true" />Daily Cards</Link>
        <h1>Choose a new password</h1>
        <p className="sub">Use at least 10 characters.</p>
        <form className="form" onSubmit={submit}>
          <label>New password<input type="password" required minLength={10} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" /></label>
          {msg && <p className="msg-error" role="alert">{msg}</p>}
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
