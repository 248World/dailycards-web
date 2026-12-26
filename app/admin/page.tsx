'use client';

import Select from '@/components/Select';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import CardBody from '@/components/CardBody';
import { Card, Role, Tone, User } from '@/lib/types';

type Me = { username: string; role: Role };
type Tab = 'cards' | 'trash' | 'users' | 'backup';

const blank = { tag: '', title: '', intro: '', items: '', code: '', note: '', deck: 'Daily', sources: '' };
const todayStr = () => new Date().toISOString().slice(0, 10);
const statusOf = (c: Card) => c.status ?? 'published';
const label: Record<string, string> = { draft: 'Draft', review: 'In review', published: 'Published', trashed: 'Trash' };

const parseItems = (text: string) =>
  text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const [head, body, tone] = l.split('|').map((p) => p.trim());
    return { head, body: body ?? '', tone: tone as Tone | undefined };
  });
const itemsToText = (c: Card) =>
  (c.items ?? []).map((i) => [i.head, i.body, i.tone ?? ''].join(' | ').replace(/ \| $/, '')).join('\n');

async function api(url: string, method = 'GET', body?: unknown) {
  const r = await fetch(url, {
    method,
    headers: body ? { 'content-type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, ...j } as any;
}

export default function Admin() {
  const [me, setMe] = useState<Me | null>(null);
  const [checking, setChecking] = useState(true);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api('/api/auth/me').then((r) => { setMe(r.user ?? null); setChecking(false); });
  }, []);

  if (checking) return <main className="wrap"><p className="msg">Loading…</p></main>;
  if (!me) return <Login onDone={setMe} />;

  return (
    <Panel me={me} msg={msg} setMsg={setMsg} onLogout={async () => { await api('/api/auth/logout', 'POST', {}); setMe(null); }} />
  );
}

function Login({ onDone }: { onDone: (m: Me) => void }) {
  const [username, setU] = useState('');
  const [password, setP] = useState('');
  const [err, setErr] = useState('');

  async function go(e: FormEvent) {
    e.preventDefault();
    const r = await api('/api/auth/login', 'POST', { username, password });
    if (!r.ok) return setErr(r.error ?? 'Sign in failed.');
    const m = await api('/api/auth/me');
    if (m.user) onDone(m.user);
  }

  return (
    <main className="wrap">
      <header className="top" style={{ padding: '22px 0' }}>
        <div className="logo"><span className="dot" aria-hidden="true" />DailyCards admin</div>
        <a className="pill" href="/">View site</a>
      </header>
      <form className="form" onSubmit={go} style={{ maxWidth: 380 }}>
        <label>Username<input value={username} onChange={(e) => setU(e.target.value)} autoComplete="username" required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setP(e.target.value)} autoComplete="current-password" required /></label>
        <div className="row"><button className="btn btn-primary">Sign in</button></div>
        <span className="msg" role="alert">{err}</span>
        <span className="msg">The first account is <b>owner</b>, with the ADMIN_PASSWORD you set in Vercel.</span>
      </form>
    </main>
  );
}

function Panel({ me, msg, setMsg, onLogout }: { me: Me; msg: string; setMsg: (s: string) => void; onLogout: () => void }) {
  const admin = me.role === 'admin';
  const [tab, setTab] = useState<Tab>('cards');
  const [cards, setCards] = useState<Card[]>([]);
  const [f, setF] = useState(blank);
  const [date, setDate] = useState(todayStr());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [ownWords, setOwnWords] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const load = useCallback(async () => {
    const r = await api('/api/manage/cards');
    if (r.ok) setCards(r.cards);
  }, []);
  useEffect(() => { load(); }, [load]);

  function reset() { setF(blank); setDate(todayStr()); setEditingId(null); setOwnWords(false); setShowPreview(false); }

  function edit(c: Card) {
    setEditingId(c.id); setDate(c.publishOn); setOwnWords(false);
    setF({ tag: c.tag, title: c.title, intro: c.intro ?? '', items: itemsToText(c), code: c.code ?? '', note: c.note ?? '', deck: c.deck, sources: c.sources ?? '' });
    setMsg(c.reviewNote ? `Sent back: ${c.reviewNote}` : `Editing: ${c.title}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    const r = await api('/api/manage/cards', 'POST', { ...f, items: parseItems(f.items), publishOn: date, id: editingId ?? undefined });
    if (!r.ok) return setMsg(r.error ?? 'Could not save.');
    setMsg(`Saved as ${label[statusOf(r.card)].toLowerCase()}: ${r.card.title}`);
    reset(); load();
  }

  async function act(c: Card, action: string, note?: string) {
    const r = await api(`/api/manage/cards/${encodeURIComponent(c.id)}`, 'POST', { action, note });
    setMsg(r.ok ? `Done: ${action} "${c.title}"` : r.error ?? 'Failed.');
    if (editingId === c.id) reset();
    load();
  }

  const set = (k: keyof typeof blank) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const preview: Card = { id: 'preview', publishOn: date, deck: f.deck, tag: f.tag || 'TAG', title: f.title || 'Title', intro: f.intro || undefined, items: parseItems(f.items), code: f.code || undefined, note: f.note || undefined, sources: f.sources || undefined };

  const active = cards.filter((c) => statusOf(c) !== 'trashed');
  const trash = cards.filter((c) => statusOf(c) === 'trashed');
  const review = active.filter((c) => statusOf(c) === 'review');

  return (
    <main className="wrap">
      <header className="top" style={{ padding: '22px 0' }}>
        <div className="logo"><span className="dot" aria-hidden="true" />DailyCards admin</div>
        <div className="admin-actions">
          <span className="admin-who">{me.username} · {admin ? 'publisher' : 'writer'}</span>
          <a className="btn btn-sm" href="/admin/learn">Course content</a>
          <a className="btn btn-sm" href="/">View site</a>
          <button className="btn btn-sm" onClick={onLogout}>Sign out</button>
        </div>
      </header>

      <div className="tabs" role="tablist">
        {(['cards', ...(admin ? ['trash', 'users', 'backup'] : [])] as Tab[]).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className="chipbtn" aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t === 'cards' ? `Cards (${active.length})` : t === 'trash' ? `Trash (${trash.length})` : t === 'users' ? 'Team' : 'Backup'}
          </button>
        ))}
      </div>
      <p className="msg" role="status" style={{ minHeight: 22 }}>{msg}</p>

      {tab === 'cards' && (
        <>
          {admin && review.length > 0 && <p className="note-review"><b>{review.length}</b> card{review.length > 1 ? 's' : ''} waiting for your review.</p>}
          <div className="admin-split">
          <form className="form admin-editor" onSubmit={save}>
            <h2>{editingId ? 'Edit card' : 'New card'}</h2>
            <label>Publish date (a card shows on this day once it is published)<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
            <label>Tag (e.g. 16 THE IDEA)<input value={f.tag} onChange={set('tag')} required /></label>
            <label>Title<input value={f.title} onChange={set('title')} required /></label>
            <label>Deck<input value={f.deck} onChange={set('deck')} /></label>
            <label>Intro (optional)<textarea rows={2} value={f.intro} onChange={set('intro')} /></label>
            <label>Items, one per line: Head | Body | tone (yellow, white, blue, orange)<textarea rows={5} value={f.items} onChange={set('items')} placeholder="GET | Read something | yellow" /></label>
            <label>Code (optional)<textarea rows={3} value={f.code} onChange={set('code')} /></label>
            <label>Note (optional)<textarea rows={2} value={f.note} onChange={set('note')} /></label>
            <label>Sources (required to submit for review)<input value={f.sources} onChange={set('sources')} placeholder="e.g. MDN Web Docs, official docs link" /></label>
            <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontWeight: 400 }}>
              <input type="checkbox" checked={ownWords} onChange={(e) => setOwnWords(e.target.checked)} style={{ width: 20, height: 20 }} />
              I wrote this in my own words and checked the facts.
            </label>
            <div className="row">
              <button className="btn btn-primary">{editingId ? 'Save changes' : 'Save draft'}</button>
              <button type="button" className="btn" onClick={() => setShowPreview(!showPreview)}>{showPreview ? 'Hide preview' : 'Preview'}</button>
              {editingId && <button type="button" className="btn" onClick={() => { reset(); setMsg(''); }}>Cancel</button>}
            </div>
          </form>
          {showPreview && <div className="sheet" style={{ marginBottom: 24, maxWidth: 640 }}><CardBody card={preview} /></div>}

          <div className="list admin-list">
            <h2>{admin ? 'All cards' : 'My cards'} <span className="count">{active.length}</span></h2>
            {active.length === 0 && <p className="msg">No cards yet.</p>}
            {active.map((c) => {
              const st = statusOf(c);
              const mine = c.createdBy === me.username;
              return (
                <div key={c.id}>
                  <span>
                    {c.publishOn} &middot; <b>{c.title}</b> <span className={`st st-${st}`}>{label[st]}</span>
                    <small style={{ display: 'block', color: 'var(--g550)' }}>by {c.createdBy ?? 'unknown'}{c.reviewNote ? ` · note: ${c.reviewNote}` : ''}</small>
                  </span>
                  <span className="row row-actions">
                    {(admin || (mine && st === 'draft')) && <button className="btn btn-sm" onClick={() => edit(c)}>Edit</button>}
                    {(admin || mine) && st === 'draft' && <button className="btn btn-sm" onClick={() => act(c, 'submit')}>Submit</button>}
                    {admin && st === 'review' && <button className="btn btn-sm btn-primary" onClick={() => act(c, 'approve')}>Approve</button>}
                    {admin && st === 'review' && <button className="btn btn-sm" onClick={() => { const n = window.prompt('What needs to change?') ; if (n !== null) act(c, 'reject', n); }}>Send back</button>}
                    {admin && st === 'draft' && <button className="btn btn-sm btn-primary" onClick={() => act(c, 'approve')}>Publish</button>}
                    {admin && st === 'published' && <button className="btn btn-sm" onClick={() => act(c, 'unpublish')}>Unpublish</button>}
                    {(admin || (mine && st === 'draft')) && <button className="btn btn-sm" onClick={() => { if (window.confirm(`Move "${c.title}" to trash?`)) act(c, 'trash'); }}>Trash</button>}
                  </span>
                </div>
              );
            })}
          </div>
          </div>
        </>
      )}

      {tab === 'trash' && admin && (
        <div className="list">
          <h2>Trash</h2>
          {trash.length === 0 && <p className="msg">Trash is empty.</p>}
          {trash.map((c) => (
            <div key={c.id}>
              <span>{c.publishOn} &middot; <b>{c.title}</b></span>
              <span className="row">
                <button className="btn btn-sm" onClick={() => act(c, 'restore')}>Restore</button>
                <button className="btn" onClick={() => { if (window.confirm(`Delete "${c.title}" forever? This cannot be undone.`)) act(c, 'purge'); }}>Delete forever</button>
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === 'users' && admin && <Team setMsg={setMsg} />}
      {tab === 'backup' && admin && <Backup setMsg={setMsg} reload={load} />}
    </main>
  );
}

function Team({ setMsg }: { setMsg: (s: string) => void }) {
  const [users, setUsers] = useState<User[]>([]);
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [role, setRole] = useState<Role>('writer');
  const load = useCallback(async () => { const r = await api('/api/manage/users'); if (r.ok) setUsers(r.users); }, []);
  useEffect(() => { load(); }, [load]);

  async function add(e: FormEvent) {
    e.preventDefault();
    const r = await api('/api/manage/users', 'POST', { username: u, password: p, role });
    setMsg(r.ok ? `Added ${u}. Share the password with them privately.` : r.error);
    if (r.ok) { setU(''); setP(''); load(); }
  }
  async function remove(name: string) {
    if (!window.confirm(`Remove ${name}? They will be signed out.`)) return;
    await api(`/api/manage/users?username=${encodeURIComponent(name)}`, 'DELETE');
    load();
  }

  return (
    <>
      <form className="form" onSubmit={add}>
        <h2>Add a team member</h2>
        <label>Username (lowercase)<input value={u} onChange={(e) => setU(e.target.value)} required /></label>
        <label>Temporary password (10+ characters)<input type="password" value={p} onChange={(e) => setP(e.target.value)} required autoComplete="new-password" /></label>
        <label>Role
          <Select value={role} onChange={(e) => setRole(e.target.value as Role)}>
            <option value="writer">Writer: can write drafts and submit them</option>
            <option value="admin">Publisher: can approve, publish and manage the team</option>
          </Select>
        </label>
        <div className="row"><button className="btn btn-primary">Add member</button></div>
      </form>
      <div className="list">
        <h2>Team</h2>
        {users.map((x) => (
          <div key={x.username}>
            <span><b>{x.username}</b> &middot; {x.role === 'admin' ? 'Publisher' : 'Writer'}</span>
            {x.username !== 'owner' && <button className="btn" onClick={() => remove(x.username)}>Remove</button>}
          </div>
        ))}
      </div>
    </>
  );
}

function Backup({ setMsg, reload }: { setMsg: (s: string) => void; reload: () => void }) {
  async function restore(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const r = await api('/api/manage/import', 'POST', data);
      setMsg(r.ok ? `Restored ${r.restored} card(s).${r.skipped?.length ? ` Skipped ${r.skipped.length}.` : ''}` : r.error);
      reload();
    } catch { setMsg('That file is not a valid backup.'); }
    e.target.value = '';
  }
  return (
    <div className="form">
      <h2>Backup</h2>
      <p className="msg">Download every card, including drafts and trash. Do this before big changes.</p>
      <div className="row"><a className="btn btn-primary" href="/api/manage/export" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>Download backup</a></div>
      <label>Restore from a backup file (cards with the same ID are overwritten)<input type="file" accept="application/json" onChange={restore} /></label>
    </div>
  );
}
