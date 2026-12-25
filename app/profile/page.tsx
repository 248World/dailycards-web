'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, useAccount } from '@/lib/client-account';
import StatsPanel from '@/components/StatsPanel';

export default function ProfilePage() {
  const router = useRouter();
  const { account, loaded, refresh } = useAccount();
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [confirm, setConfirm] = useState('');

  useEffect(() => { if (loaded && !account) router.replace('/login'); }, [loaded, account, router]);
  useEffect(() => { if (account) setName(account.name); }, [account]);
  if (!account) return <main className="profile"><p>Loading…</p></main>;

  async function save(e: React.FormEvent) {
    e.preventDefault(); setMsg('');
    const r = await api('/api/learner/profile', 'PATCH', { name });
    setMsg(r.ok ? 'Saved.' : r.data.error || 'Could not save.');
    if (r.ok) refresh();
  }
  async function logout() { await api('/api/learner/logout', 'POST'); router.push('/'); router.refresh(); }
  async function remove() {
    const r = await api('/api/learner/account', 'DELETE', { confirm });
    if (r.ok) { router.push('/'); router.refresh(); } else setMsg(r.data.error || 'Could not delete.');
  }

  return (
    <main className="profile">
      <Link href="/" className="logo"><span className="dot" aria-hidden="true" />Daily Cards</Link>
      <h1>{account.guest ? 'Free Learner' : account.name}</h1>
      <StatsPanel full />
      {account.guest ? (
        <div className="panel">
          <h2>Keep your progress</h2>
          <p>You are playing as a guest on this device. Create a free account to keep your progress and use it anywhere.</p>
          <Link className="btn btn-primary" href="/login?mode=register">Create account</Link>
        </div>
      ) : (
        <div className="panel">
          <h2>Your details</h2>
          <form className="form" onSubmit={save}>
            <label>Name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} /></label>
            <label>Email<input value={account.email ?? ''} disabled /></label>
            {msg && <p className={msg === 'Saved.' ? 'msg-ok' : 'msg-error'} role="status">{msg}</p>}
            <div><button className="btn btn-primary">Save changes</button></div>
          </form>
        </div>
      )}
      <div className="panel">
        <h2>Session</h2>
        <button className="btn" onClick={logout}>Sign out</button>
      </div>
      <div className="panel">
        <h2>Delete account</h2>
        <p>This permanently deletes your account and cannot be undone. Type DELETE to confirm.</p>
        <div className="form">
          <input aria-label="Type DELETE to confirm" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          <div><button className="btn danger" disabled={confirm !== 'DELETE'} onClick={remove}>Delete my account</button></div>
        </div>
      </div>
    </main>
  );
}
