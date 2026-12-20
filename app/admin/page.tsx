'use client';

import { FormEvent, useState } from 'react';
import CardBody from '@/components/CardBody';
import { Card, Tone } from '@/lib/types';

const blank = { tag: '', title: '', intro: '', items: '', code: '', note: '', deck: 'Daily' };
const today = () => new Date().toISOString().slice(0, 10);

const parseItems = (text: string) =>
  text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const [head, body, tone] = l.split('|').map((p) => p.trim());
    return { head, body: body ?? '', tone: tone as Tone | undefined };
  });

const itemsToText = (c: Card) =>
  (c.items ?? []).map((i) => [i.head, i.body, i.tone ?? ''].join(' | ').replace(/ \| $/, '')).join('\n');

export default function Admin() {
  const [pw, setPw] = useState('');
  const [date, setDate] = useState(today());
  const [f, setF] = useState(blank);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const [cards, setCards] = useState<Card[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  const headers = { 'content-type': 'application/json', 'x-admin-password': pw };

  async function load() {
    const r = await fetch('/api/cards', { headers });
    if (r.ok) {
      setCards((await r.json()).cards);
    } else setMsg('Wrong password.');
  }

  function reset() {
    setF(blank);
    setDate(today());
    setEditingId(null);
    setShowPreview(false);
  }

  function edit(c: Card) {
    setEditingId(c.id);
    setDate(c.publishOn);
    setF({
      tag: c.tag, title: c.title, intro: c.intro ?? '', items: itemsToText(c),
      code: c.code ?? '', note: c.note ?? '', deck: c.deck,
    });
    setMsg(`Editing: ${c.title}. Change anything and click UPDATE CARD.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const r = await fetch('/api/cards', {
      method: 'POST',
      headers,
      body: JSON.stringify({ ...f, items: parseItems(f.items), publishOn: date, id: editingId ?? undefined }),
    });
    const j = await r.json();
    if (r.ok) {
      setMsg(`${editingId ? 'Updated' : 'Saved'}: ${j.card.title} (shows on ${j.card.publishOn})`);
      reset();
      load();
    } else setMsg(j.error);
  }

  async function del(c: Card) {
    if (!window.confirm(`Delete "${c.title}"? This cannot be undone.`)) return;
    const r = await fetch('/api/cards?id=' + encodeURIComponent(c.id), { method: 'DELETE', headers });
    setMsg(r.ok ? `Deleted: ${c.title}` : 'Delete failed.');
    if (editingId === c.id) reset();
    load();
  }

  const set = (k: keyof typeof blank) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const preview: Card = {
    id: 'preview', publishOn: date, deck: f.deck, tag: f.tag || 'TAG', title: f.title || 'Title',
    intro: f.intro || undefined, items: parseItems(f.items), code: f.code || undefined, note: f.note || undefined,
  };
  const t = today();

  return (
    <main className="wrap">
      <div className="top"><div className="logo">ADMIN</div><a className="pill" href="/">VIEW SITE</a></div>
      <form className="form" onSubmit={submit}>
        <label>Admin password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} required /></label>
        <div className="row"><button type="button" className="btn alt" onClick={load}>LOAD CARDS</button></div>
        <h2 style={{ margin: '8px 0 0' }}>{editingId ? 'EDIT CARD' : 'NEW CARD'}</h2>
        <label>Publish date (future dates stay hidden until that day)<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
        <label>Tag (e.g. 16 THE IDEA)<input value={f.tag} onChange={set('tag')} required /></label>
        <label>Title<input value={f.title} onChange={set('title')} required /></label>
        <label>Deck<input value={f.deck} onChange={set('deck')} /></label>
        <label>Intro (optional)<textarea rows={2} value={f.intro} onChange={set('intro')} /></label>
        <label>Items, one per line: Head | Body | tone (yellow, white, blue, orange)<textarea rows={5} value={f.items} onChange={set('items')} placeholder="GET | Read something | yellow" /></label>
        <label>Code (optional)<textarea rows={3} value={f.code} onChange={set('code')} /></label>
        <label>Note (optional)<textarea rows={2} value={f.note} onChange={set('note')} /></label>
        <div className="row">
          <button className="btn">{editingId ? 'UPDATE CARD' : 'SAVE CARD'}</button>
          <button type="button" className="btn alt" onClick={() => setShowPreview(!showPreview)}>{showPreview ? 'HIDE PREVIEW' : 'PREVIEW'}</button>
          {editingId && <button type="button" className="btn alt" onClick={() => { reset(); setMsg(''); }}>CANCEL EDIT</button>}
        </div>
        <span className="msg" role="status">{msg}</span>
      </form>

      {showPreview && (
        <div className="sheet" style={{ marginBottom: 30 }}>
          <CardBody card={preview} />
        </div>
      )}

      <div className="list">
        <h2 style={{ margin: 0 }}>ALL CARDS ({cards.length})</h2>
        {cards.map((c) => (
          <div key={c.id}>
            <span>{c.publishOn} &middot; {c.title} {c.publishOn > t && <b>(SCHEDULED)</b>}</span>
            <span className="row">
              <button className="btn alt" onClick={() => edit(c)}>EDIT</button>
              <button className="btn alt" onClick={() => del(c)}>DELETE</button>
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
