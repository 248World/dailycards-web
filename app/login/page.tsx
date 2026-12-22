'use client';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, useAccount } from '@/lib/client-account';

type Mode = 'login' | 'register' | 'forgot';
const ERRORS: Record<string, string> = {
  'google-off': 'Google sign-in is not set up yet.',
  'google-state': 'Google sign-in expired. Please try again.',
  'google-failed': 'Google sign-in failed. Please try again.',
};

function Form() {
  const router = useRouter();
  const params = useSearchParams();
  const { options, account, loaded } = useAccount();
  const [mode, setMode] = useState<Mode>(params.get('mode') === 'register' ? 'register' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [msg, setMsg] = useState(ERRORS[params.get('error') ?? ''] ?? '');
  const [ok, setOk] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (loaded && account && !account.guest) router.replace('/profile'); }, [loaded, account, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(''); setOk(''); setBusy(true);
    const path = mode === 'login' ? 'login' : mode === 'register' ? 'register' : 'forgot';
    const r = await api(`/api/learner/${path}`, 'POST', { email, password, name });
    setBusy(false);
    if (!r.ok) return setMsg(r.data.error || 'Something went wrong.');
    if (mode === 'forgot') return setOk('If that email has an account, a reset link is on its way.');
    router.push('/profile');
  }

  async function guest() {
    setBusy(true);
    const r = await api('/api/learner/guest', 'POST');
    setBusy(false);
    if (r.ok) router.push('/'); else setMsg(r.data.error || 'Could not start a free session.');
  }

  const title = mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Create your account' : 'Reset your password';
  return (
    <main className="auth">
      <div className="auth-card">
        <Link href="/" className="logo" style={{ marginBottom: 24 }}><span className="dot" aria-hidden="true" />Daily Cards</Link>
        <h1>{title}</h1>
        <p className="sub">{mode === 'forgot' ? 'Enter your email and we will send a reset link.' : 'Learn and apply each day.'}</p>

        {mode !== 'forgot' && (
          <div className="tabs2" role="group" aria-label="Sign in or register">
            <button type="button" className={`btn${mode === 'login' ? ' btn-primary' : ''}`} aria-pressed={mode === 'login'} onClick={() => { setMode('login'); setMsg(''); }}>Sign in</button>
            <button type="button" className={`btn${mode === 'register' ? ' btn-primary' : ''}`} aria-pressed={mode === 'register'} onClick={() => { setMode('register'); setMsg(''); }}>Register</button>
          </div>
        )}

        <form className="form" onSubmit={submit}>
          {mode === 'register' && <label>Name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} /></label>}
          <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
          {mode !== 'forgot' && (
            <label>Password<input type="password" required minLength={mode === 'register' ? 10 : 1} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
              {mode === 'register' && <span style={{ fontWeight: 400, color: 'var(--g600)' }}>At least 10 characters.</span>}
            </label>
          )}
          {msg && <p className="msg-error" role="alert">{msg}</p>}
          {ok && <p className="msg-ok" role="status">{ok}</p>}
          <button className="btn btn-primary" disabled={busy}>{mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Send reset link'}</button>
        </form>

        {mode === 'login' && <p style={{ margin: '12px 0 0' }}><button className="linkbtn" onClick={() => { setMode('forgot'); setMsg(''); }}>Forgot your password?</button></p>}
        {mode === 'forgot' && <p style={{ margin: '12px 0 0' }}><button className="linkbtn" onClick={() => { setMode('login'); setMsg(''); setOk(''); }}>Back to sign in</button></p>}

        {mode !== 'forgot' && (
          <>
            <div className="divider">or</div>
            <div className="stack">
              {options.google && <a className="btn" href="/api/learner/google">Continue with Google</a>}
              <button className="btn" onClick={guest} disabled={busy}>Enter as a free player</button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default function LoginPage() {
  return <Suspense><Form /></Suspense>;
}
