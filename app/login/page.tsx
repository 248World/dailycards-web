'use client';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, useAccount } from '@/lib/client-account';
import PasswordField from '@/components/PasswordField';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
      <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.9-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.8 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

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

  useEffect(() => { if (loaded && account && !account.guest) router.replace('/'); }, [loaded, account, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(''); setOk(''); setBusy(true);
    const path = mode === 'login' ? 'login' : mode === 'register' ? 'register' : 'forgot';
    const r = await api(`/api/learner/${path}`, 'POST', { email, password, name });
    setBusy(false);
    if (!r.ok) return setMsg(r.data.error || 'Something went wrong.');
    if (mode === 'forgot') return setOk('If that email has an account, a reset link is on its way.');
    router.replace('/');
    router.refresh();
  }

  async function guest() {
    setBusy(true);
    const r = await api('/api/learner/guest', 'POST');
    setBusy(false);
    if (r.ok) router.push('/'); else setMsg(r.data.error || 'Could not start a free session.');
  }

  const title = mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Create your account' : 'Reset your password';
  return (
    <main className="auth auth-split">
      <aside className="auth-aside" aria-label="About DailyCards">
        <Link href="/" className="aside-logo"><span className="dot" aria-hidden="true" />DailyCards</Link>
        <h2>Learn and apply <em>each day.</em></h2>
        <p>Short lessons, hands-on practice and quick assessments, built for self-taught learners.</p>
        <ul className="aside-list">
          <li><b>Short lessons</b><span>Learn one idea at a time, at your own pace.</span></li>
          <li><b>Real practice</b><span>Code in the browser and use a guided terminal.</span></li>
          <li><b>See your progress</b><span>Earn XP, build streaks and unlock achievements.</span></li>
        </ul>
        <div className="aside-float" aria-hidden="true"><span className="flame">&#128293;</span><div><strong>Build a streak</strong><small>Learn a little every day</small></div></div>
      </aside>
      <div className="auth-card">
        <Link href="/" className="logo" style={{ marginBottom: 24 }}><span className="dot" aria-hidden="true" />DailyCards</Link>
        <h1>{title}</h1>
        <p className="sub">{mode === 'forgot' ? 'Enter your email and we will send a reset link.' : mode === 'register' ? 'Free forever. Keep your progress on every device.' : 'Sign in to pick up where you left off.'}</p>

        {mode !== 'forgot' && (
          <div className="tabs2" role="group" aria-label="Sign in or register">
            <button type="button" className={`btn${mode === 'login' ? ' btn-primary' : ''}`} aria-pressed={mode === 'login'} onClick={() => { setMode('login'); setMsg(''); }}>Sign in</button>
            <button type="button" className={`btn${mode === 'register' ? ' btn-primary' : ''}`} aria-pressed={mode === 'register'} onClick={() => { setMode('register'); setMsg(''); }}>Register</button>
          </div>
        )}

        <form className="form" onSubmit={submit}>
          <div className="form-fields" key={mode}>
          {mode === 'register' && <label>Name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} /></label>}
          <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
          {mode !== 'forgot' && (
            <PasswordField label="Password" value={password} onChange={setPassword} minLength={mode === 'register' ? 10 : 1} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} hint={mode === 'register' ? 'At least 10 characters.' : undefined} />
          )}
          </div>
          <div className="form-msg" aria-live="polite">
            {msg && <p className="msg-error" role="alert">{msg}</p>}
            {ok && <p className="msg-ok" role="status">{ok}</p>}
          </div>
          <button className="btn btn-primary" disabled={busy}>{mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Send reset link'}</button>
        </form>

        {mode === 'login' && <p style={{ margin: '12px 0 0' }}><button type="button" className="linkbtn" onClick={() => { setMode('forgot'); setMsg(''); }}>Forgot your password?</button></p>}
        {mode === 'forgot' && <p style={{ margin: '12px 0 0' }}><button type="button" className="linkbtn" onClick={() => { setMode('login'); setMsg(''); setOk(''); }}>Back to sign in</button></p>}

        {mode !== 'forgot' && (
          <>
            <div className="divider">or</div>
            <div className="stack">
              {!loaded ? <span className="btn btn-ghost" aria-hidden="true" /> : options.google && <a className="btn btn-google" href="/api/learner/google"><GoogleIcon />Continue with Google</a>}
              <button type="button" className="btn" onClick={guest} disabled={busy}>Enter as a Free Learner</button>
              <p className="guest-note">No account needed. Your progress is saved on this device only.</p>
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
