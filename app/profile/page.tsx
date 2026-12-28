'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, useAccount } from '@/lib/client-account';
import StatsPanel from '@/components/StatsPanel';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { useT } from '@/components/I18n';

const PERKS = [
  'Keep your XP, level and streak if you clear your browser or change device',
  'Pick up exactly where you left off on any phone or computer',
  'Reset your password by email if you ever forget it',
];

export default function ProfilePage() {
  const router = useRouter();
  const { t } = useT();
  const { account, loaded, refresh } = useAccount();
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [confirm, setConfirm] = useState('');

  useEffect(() => { if (loaded && !account) router.replace('/login'); }, [loaded, account, router]);
  useEffect(() => { if (account) setName(account.name); }, [account]);

  if (!account) {
    return (
      <>
        <SiteHeader />
        <div className="wrap">
          <main className="profile" aria-busy="true"><div className="skeleton sk-hero" /><div className="skeleton sk-row" /></main>
        </div>
        <SiteFooter />
      </>
    );
  }

  async function save(e: React.FormEvent) {
    e.preventDefault(); setMsg('');
    const r = await api('/api/learner/profile', 'PATCH', { name });
    setMsg(r.ok ? t('Saved.') : r.data.error || t('Could not save.'));
    if (r.ok) refresh();
  }
  async function logout() { await api('/api/learner/logout', 'POST'); router.push('/'); router.refresh(); }
  async function remove() {
    const r = await api('/api/learner/account', 'DELETE', { confirm });
    if (r.ok) { router.push('/'); router.refresh(); } else setMsg(r.data.error || t('Could not delete.'));
  }

  const display = account.guest ? t('Free Learner') : account.name;
  const initial = account.guest ? '' : (account.name.trim()[0] || '?').toUpperCase();

  return (
    <>
    <SiteHeader />
    <div className="wrap">
      <main className="profile rise-group">
        <section className="profile-hero" aria-label={t('Your profile')}>
          <div className="avatar" aria-hidden="true">
            {initial || (
              <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></svg>
            )}
          </div>
          <div className="profile-id">
            <h1>{display}</h1>
            <p className="profile-sub">{account.guest ? t('Guest profile · saved on this device only') : account.email}</p>
          </div>
          <Link className="btn" href="/">{t('Back to learning')}</Link>
        </section>

        {account.guest && (
          <section className="panel upsell">
            <h2>{t('Keep your progress for good')}</h2>
            <p>{t('A Free Learner can try everything without signing up, but progress lives only in this browser. A free account fixes that:')}</p>
            <ul className="perks">{PERKS.map((p) => <li key={p}>{t(p)}</li>)}</ul>
            <div className="row">
              <Link className="btn btn-primary" href="/login?mode=register">{t('Create free account')}</Link>
              <Link className="btn" href="/login">{t('I already have one')}</Link>
            </div>
          </section>
        )}

        <StatsPanel full />

        {!account.guest && (
          <section className="panel">
            <h2>{t('Your details')}</h2>
            <form className="form" onSubmit={save}>
              <label>{t('Name')}<input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} /></label>
              <label>{t('Email')}<input value={account.email ?? ''} disabled /></label>
              <div className="form-msg" aria-live="polite">{msg && <p className={msg === t('Saved.') ? 'msg-ok' : 'msg-error'}>{msg}</p>}</div>
              <div><button className="btn btn-primary">{t('Save changes')}</button></div>
            </form>
          </section>
        )}

        <section className="panel">
          <h2>{t('Session')}</h2>
          <p className="muted" style={{ marginTop: 0 }}>{account.guest ? t('Signing out as a Free Learner means you cannot come back to this progress. Create an account first to keep it.') : t('Sign out on this device. Your progress stays saved to your account.')}</p>
          <button className="btn" onClick={logout}>{t('Sign out')}</button>
        </section>

        <details className="panel danger-zone">
          <summary>{t('Delete account')}</summary>
          <p>{t('This permanently deletes your account and all progress. It cannot be undone. Type DELETE to confirm.')}</p>
          <div className="form">
            <input aria-label={t('Type DELETE to confirm')} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="off" />
            <div><button className="btn danger" disabled={confirm !== 'DELETE'} onClick={remove}>{t('Delete my account')}</button></div>
          </div>
        </details>
      </main>
    </div>
    <SiteFooter />
    </>
  );
}
