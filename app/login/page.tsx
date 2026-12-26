'use client';
import Link from 'next/link';
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, useAccount } from '@/lib/client-account';
import PasswordField from '@/components/PasswordField';
import GlideGroup from '@/components/GlideGroup';
import ThemeToggle from '@/components/ThemeToggle';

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

function safeNext(v: string | null) { return v && v.startsWith('/') && !v.startsWith('//') && !v.startsWith('/login') ? v : '/'; }

function Form() {
  const router = useRouter();
  const card = useRef<HTMLDivElement>(null);
  const [pt, setPt] = useState<number | null>(null);
  // Centre the card vertically once, from the height the screen has before the keyboard opens.
  // It is only re-centred when the width changes (rotation), never when the keyboard appears,
  // and never when switching tabs, so nothing moves while the person types.
  useLayoutEffect(() => {
    let w = window.innerWidth;
    const h0 = window.innerHeight;
    const centre = () => { const ch = card.current?.offsetHeight ?? 0; setPt(Math.max(16, Math.round((h0 - ch) / 2))); };
    centre();
    document.fonts?.ready.then(centre).catch(() => {});
    const onResize = () => { if (window.innerWidth !== w) { w = window.innerWidth; centre(); } };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const params = useSearchParams();
  const next = safeNext(params.get('next'));
  const { options, account, loaded } = useAccount();
  const [mode, setMode] = useState<Mode>(params.get('mode') === 'register' ? 'register' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [msg, setMsg] = useState(ERRORS[params.get('error') ?? ''] ?? '');
  const [ok, setOk] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (loaded && account && !account.guest) router.replace(next); }, [loaded, account, router, next]);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(''); setOk(''); setBusy(true);
    const path = mode === 'login' ? 'login' : mode === 'register' ? 'register' : 'forgot';
    const r = await api(`/api/learner/${path}`, 'POST', { email, password, name });
    setBusy(false);
    if (!r.ok) return setMsg(r.data.error || 'Something went wrong.');
    if (mode === 'forgot') return setOk('If that email has an account, a reset link is on its way.');
    router.replace(next);
    router.refresh();
  }

  async function guest() {
    setBusy(true);
    const r = await api('/api/learner/guest', 'POST');
    setBusy(false);
    if (r.ok) router.push(next); else setMsg(r.data.error || 'Could not start a free session.');
  }

  const title = mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create your account' : 'Reset your password';
  return (
    <main className="auth entry" style={pt === null ? undefined : { paddingTop: pt }}>
      <Preloader />
      <div className="entry-wrap" ref={card}>
        <div className="auth-top"><Link href="/login" className="logo"><span className="dot" aria-hidden="true" />DailyCards</Link><ThemeToggle /></div>
        <h1 className="entry-title">How would you like to learn today?</h1>
        <p className="sub">DailyCards is free for everyone. Pick how you want to enter.</p>
        <div className="entry-grid">
          <section className="auth-card" aria-labelledby="opt-reg">
            <p className="opt-label">Option A</p>
            <h2 id="opt-reg">Registered user</h2>
            <p className="sub">{mode === 'forgot' ? 'Enter your email and we will send a reset link.' : mode === 'register' ? 'Keep your progress on every device.' : 'Sign in to continue your learning progress.'}</p>

            {mode !== 'forgot' && (
              <GlideGroup className="tabs2 seg" role="group" aria-label="Sign in or create account">
                <button type="button" className="chipbtn" aria-pressed={mode === 'login'} onClick={() => { setMode('login'); setMsg(''); }}>Sign in</button>
                <button type="button" className="chipbtn" aria-pressed={mode === 'register'} onClick={() => { setMode('register'); setMsg(''); }}>Create account</button>
              </GlideGroup>
            )}

            <form className="form" onSubmit={submit}>
              <div className="form-fields" key={mode}>
              {mode === 'register' && <label>Name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} /></label>}
              <label>Email address<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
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

            {mode === 'login' && <p style={{ margin: '12px 0 0' }}><button type="button" className="linkbtn" onClick={() => { setMode('forgot'); setMsg(''); }}>Forgot password?</button></p>}
            {mode === 'forgot' && <p style={{ margin: '12px 0 0' }}><button type="button" className="linkbtn" onClick={() => { setMode('login'); setMsg(''); setOk(''); }}>Back to sign in</button></p>}

            {mode !== 'forgot' && (!loaded ? null : options.google && (
              <>
                <div className="divider">or</div>
                <a className="btn btn-google" href="/api/learner/google"><GoogleIcon />Continue with Google</a>
              </>
            ))}
          </section>

          <section className="auth-card free-card" aria-labelledby="opt-free">
            <p className="opt-label">Option B</p>
            <h2 id="opt-free">Free learner</h2>
            <p className="sub">Explore courses, learn new technologies, and practise your skills without creating an account.</p>
            <ul className="free-list">
              <li>All courses and lessons, free</li>
              <li>Code Lab and assessments</li>
              <li>Progress saved on this device</li>
            </ul>
            <button type="button" className="btn btn-primary" onClick={guest} disabled={busy}>Continue as a Free Learner</button>
            <p className="guest-note">No email or password. You can create an account later to keep your history across devices.</p>
          </section>
        </div>
        <p className="entry-privacy">We count visits anonymously to improve DailyCards. No IP addresses are stored.</p>
      </div>
    </main>
  );
}

function Preloader() {
  const [gone, setGone] = useState(false);
  useLayoutEffect(() => { try { if (sessionStorage.getItem('dc-pre')) setGone(true); else sessionStorage.setItem('dc-pre', '1'); } catch {} }, []);
  if (gone) return null;
  return (
    <div className="preloader" aria-hidden="true" onAnimationEnd={(e) => { if (e.animationName === 'pre-out') setGone(true); }}>
      <div className="pre-brand"><span className="dot" /><b>DailyCards</b></div>
      <p>Learn and apply each day.</p>
      <span className="pre-bar" />
    </div>
  );
}

export default function LoginPage() {
  return <Suspense><Form /></Suspense>;
}
