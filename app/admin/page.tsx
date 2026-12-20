'use client';

import { FormEvent, useState } from 'react';
import { Card } from '@/lib/types';

const blank = { tag: '', title: '', intro: '', items: '', code: '', note: '', deck: 'Daily' };

export default function Admin() {
  const [pw, setPw] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [f, setF] = useState(blank);
  const [msg, setMsg] = useState('');
  const [cards, setCards] = useState<Card[]>([]);

  const headers = { 'content-type': 'application/json', 'x-admin-password': pw };

  async function load() {
    const r = await fetch('/api/cards', { headers });
    if (r.ok) setCards((await r.json()).cards);
    else setMsg('Wrong password.');
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    // Items: one per line as  Head | Body | tone (tone optional: yellow, white, blue, orange)
    const items = f.items.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
      const [head, body, tone] = l.split('|').map((p) => p.trim());
      return { head, body: body ?? '', tone };
    });
    const r = await fetch('/api/cards', {
      method: 'POST',
      headers,
      body: JSON.stringify({ ...f, items, publishOn: date }),
    });
    const j = await r.json();
    setMsg(r.ok ? `Saved: ${j.card.title} (shows on ${j.card.publishOn})` : j.error);
    if (r.ok) { setF(blank); load(); }
  }

  async function del(id: string) {
    await fetch('/api/cards?id=' + encodeURIComponent(id), { method: 'DELETE', headers });
    load();
  }

  const set = (k: keyof typeof blank) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  return (
    <main className="wrap">
      <div className="top"><div className="logo">ADMIN</div><a className="pill" href="/">VIEW SITE</a></div>
      <form className="form" onSubmit={submit}>
        <label>Admin password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} required /></label>
        <div className="row"><button type="button" className="btn alt" onClick={load}>LOAD CARDS</button></div>
        <label>Publish date (future dates stay hidden until that day)<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
        <label>Tag (e.g. 16 THE IDEA)<input value={f.tag} onChange={set('tag')} required /></label>
        <label>Title<input value={f.title} onChange={set('title')} required /></label>
        <label>Deck<input value={f.deck} onChange={set('deck')} /></label>
        <label>Intro (optional)<textarea rows={2} value={f.intro} onChange={set('intro')} /></label>
        <label>Items, one per line: Head | Body | tone<textarea rows={5} value={f.items} onChange={set('items')} placeholder="GET | Read something | yellow" /></label>
        <label>Code (optional)<textarea rows={3} value={f.code} onChange={set('code')} /></label>
        <label>Note (optional)<textarea rows={2} value={f.note} onChange={set('note')} /></label>
        <div className="row"><button className="btn">SAVE CARD</button><span className="msg" role="status">{msg}</span></div>
      </form>
      <div className="list">
        {cards.map((c) => (
          <div key={c.id}><span>{c.publishOn} &middot; {c.title}</span><button className="btn alt" onClick={() => del(c.id)}>DELETE</button></div>
        ))}
      </div>
    </main>
  );
}
