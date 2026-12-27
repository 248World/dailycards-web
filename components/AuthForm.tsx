'use client';
import { useState } from 'react';
import { api, useAccount } from '@/lib/client-account';
import PasswordField from './PasswordField';
import GlideGroup from './GlideGroup';
import { useT } from './I18n';

export function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
      <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.9-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.8 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}


export type AuthMode = 'login' | 'register' | 'forgot';

/** The one sign-in form, used on the /login page and in the pop-up. Log in, sign up, forgot password, Google and "Continue as a Free Learner" all live here. */
export default function AuthForm({ initialMode = 'login', initialError = '', onDone }: { initialMode?: AuthMode; initialError?: string; onDone: () => void }) {
  const { t } = useT();
  const { options, loaded } = useAccount();
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [msg, setMsg] = useState(initialError);
  const [ok, setOk] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(''); setOk(''); setBusy(true);
    const path = mode === 'login' ? 'login' : mode === 'register' ? 'register' : 'forgot';
    const r = await api(`/api/learner/${path}`, 'POST', { email, password, name });
    setBusy(false);
    if (!r.ok) return setMsg(r.data.error || t('Something went wrong.'));
    if (mode === 'forgot') return setOk(t('If that email has an account, a reset link is on its way.'));
    onDone();
  }

  async function guest() {
    setBusy(true);
    const r = await api('/api/learner/guest', 'POST');
    setBusy(false);
    if (r.ok) onDone(); else setMsg(r.data.error || t('Could not start a free session.'));
  }

  return (
    <>
      {mode !== 'forgot' && (
        <GlideGroup className="tabs2 seg" role="group" aria-label={t('Log in or sign up')}>
          <button type="button" className="chipbtn" aria-pressed={mode === 'login'} onClick={() => { setMode('login'); setMsg(''); }}>{t('Log in')}</button>
          <button type="button" className="chipbtn" aria-pressed={mode === 'register'} onClick={() => { setMode('register'); setMsg(''); }}>{t('Sign up')}</button>
        </GlideGroup>
      )}

      <form className="form" onSubmit={submit}>
        <div className="form-fields" key={mode}>
          {mode === 'register' && <label>{t('Name')}<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} /></label>}
          <label>{t('Email address')}<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
          {mode !== 'forgot' && (
            <PasswordField label={t('Password')} value={password} onChange={setPassword} minLength={mode === 'register' ? 10 : 1} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} hint={mode === 'register' ? t('At least 10 characters.') : undefined} />
          )}
        </div>
        <div className="form-msg" aria-live="polite">
          {msg && <p className="msg-error" role="alert">{msg}</p>}
          {ok && <p className="msg-ok" role="status">{ok}</p>}
        </div>
        <button className="btn btn-primary" disabled={busy}>{t(mode === 'login' ? 'Log in' : mode === 'register' ? 'Sign up' : 'Send reset link')}</button>
      </form>

      {mode === 'login' && <p style={{ margin: '12px 0 0' }}><button type="button" className="linkbtn" onClick={() => { setMode('forgot'); setMsg(''); }}>{t('Forgot password?')}</button></p>}
      {mode === 'forgot' && <p style={{ margin: '12px 0 0' }}><button type="button" className="linkbtn" onClick={() => { setMode('login'); setMsg(''); setOk(''); }}>{t('Back to sign in')}</button></p>}

      {mode !== 'forgot' && (
        <>
          <div className="divider">{t('or')}</div>
          <div className="stack">
            {!loaded ? <span className="btn btn-ghost" aria-hidden="true" /> : options.google && <a className="btn btn-google" href="/api/learner/google"><GoogleIcon />{t('Continue with Google')}</a>}
            <button type="button" className="btn" onClick={guest} disabled={busy}>{t('Continue as a Free Learner')}</button>
          </div>
        </>
      )}
    </>
  );
}
