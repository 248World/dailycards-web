'use client';

import Link from 'next/link';
import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import LessonBody from '@/components/LessonBody';
import type { Chapter, Course, Lesson, Technology } from '@/lib/learn/types';
import { CATEGORIES, CATEGORY_LABEL } from '@/lib/learn/validate';

type Kind = 'courses' | 'chapters' | 'lessons' | 'technologies';
type Tab = Kind | 'activity';
type Item = Record<string, any>;
type Audit = { at: string; by: string; action: string; target: string };

async function call(url: string, method = 'GET', body?: unknown) {
  const r = await fetch(url, { method, headers: body ? { 'content-type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, ...j } as any;
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const byOrder = (a: Item, b: Item) => a.order - b.order || a.id.localeCompare(b.id);

export default function AdminLearn() {
  const [me, setMe] = useState<{ username: string; role: 'admin' | 'writer' } | null | undefined>(undefined);
  const [tab, setTab] = useState<Tab>('courses');
  const [data, setData] = useState<Record<Kind, Item[]>>({ courses: [], chapters: [], lessons: [], technologies: [] });
  const [parent, setParent] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<Item | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [msg, setMsg] = useState('');
  const [log, setLog] = useState<Audit[]>([]);

  const load = useCallback(async () => {
    const kinds: Kind[] = ['technologies', 'courses', 'chapters', 'lessons'];
    const res = await Promise.all(kinds.map((k) => call(`/api/manage/learn/${k}`)));
    const next = { ...data } as Record<Kind, Item[]>;
    kinds.forEach((k, i) => { next[k] = (res[i].items ?? []).sort(byOrder); });
    setData(next);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { (async () => { const r = await call('/api/auth/me'); setMe(r.user ?? null); if (r.user) load(); })(); }, [load]);
  useEffect(() => { if (tab === 'activity' && me?.role === 'admin') call('/api/manage/learn/audit').then((r) => setLog(r.entries ?? [])); }, [tab, me]);

  const admin = me?.role === 'admin';
  const courseId = parent.course ?? data.courses[0]?.id ?? '';
  const chapterId = parent.chapter ?? '';
  const chaptersHere = data.chapters.filter((c) => c.courseId === courseId);
  const chapterSel = chaptersHere.some((c) => c.id === chapterId) ? chapterId : chaptersHere[0]?.id ?? '';

  const list: Item[] = useMemo(() => {
    if (tab === 'chapters') return data.chapters.filter((c) => c.courseId === courseId);
    if (tab === 'lessons') return data.lessons.filter((l) => l.chapterId === chapterSel);
    return tab === 'activity' ? [] : data[tab];
  }, [tab, data, courseId, chapterSel]);

  function startNew() {
    setIsNew(true); setMsg('');
    const order = list.length + 1;
    if (tab === 'courses') setEditing({ id: '', techId: data.technologies[0]?.id ?? '', title: '', description: '', category: 'web', difficulty: 'beginner', objectives: [], minutes: 60, order, status: 'draft' });
    if (tab === 'chapters') setEditing({ id: '', courseId, title: '', description: '', objectives: [], order, status: 'draft' });
    if (tab === 'lessons') setEditing({ id: '', chapterId: chapterSel, title: '', summary: '', body: '## Heading\n\nWrite the lesson here.', order, status: 'draft' });
    if (tab === 'technologies') setEditing({ id: '', name: '', category: 'web', order, status: 'draft' });
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!editing || tab === 'activity') return;
    const r = await call(`/api/manage/learn/${tab}`, 'POST', editing);
    if (!r.ok) return setMsg(r.error || 'Could not save.');
    setMsg(`Saved. ${r.item.status === 'published' ? 'It is live.' : 'It is a draft and not visible to learners.'}`);
    setEditing(r.item); setIsNew(false); load();
  }

  async function remove(it: Item) {
    if (tab === 'activity' || !confirm(`Delete "${it.title ?? it.name ?? it.id}" permanently?`)) return;
    const r = await call(`/api/manage/learn/${tab}?id=${encodeURIComponent(it.id)}`, 'DELETE');
    setMsg(r.ok ? 'Deleted.' : r.error || 'Could not delete.');
    if (r.ok) { setEditing(null); load(); }
  }

  async function move(it: Item, dir: -1 | 1) {
    const ids = list.map((x) => x.id);
    const i = ids.indexOf(it.id), j = i + dir;
    if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    const body = tab === 'chapters' ? { kind: 'chapters', parentId: courseId, ids } : tab === 'lessons' ? { kind: 'lessons', parentId: chapterSel, ids } : null;
    if (!body) return;
    const r = await call('/api/manage/learn/reorder', 'POST', body);
    setMsg(r.ok ? 'Order saved.' : r.error || 'Could not reorder.');
    load();
  }

  if (me === undefined) return <div className="wrap"><p>Loading…</p></div>;
  if (!me) return <div className="wrap"><p>Sign in on the <Link href="/admin">admin page</Link> first.</p></div>;

  const set = (k: string, v: unknown) => setEditing((e) => (e ? { ...e, [k]: v } : e));
  const canEdit = (it: Item) => admin || it.status !== 'published';
  const tabs: [Tab, string][] = [['courses', 'Courses'], ['chapters', 'Chapters'], ['lessons', 'Lessons'], ['technologies', 'Technologies'], ...(admin ? [['activity', 'Activity'] as [Tab, string]] : [])];

  return (
    <div className="wrap">
      <header className="top" style={{ padding: '22px 0' }}>
        <div className="logo"><span className="dot" aria-hidden="true" />Course content</div>
        <div style={{ display: 'flex', gap: 8 }}><Link className="btn" href="/admin">Daily cards admin</Link><Link className="btn" href="/">View site</Link></div>
      </header>

      <div className="filters" role="group" aria-label="Content type">
        {tabs.map(([t, label]) => <button key={t} className="chipbtn" aria-pressed={tab === t} onClick={() => { setTab(t); setEditing(null); setMsg(''); }}>{label}</button>)}
      </div>
      {!admin && <p className="muted">You can write drafts. An admin publishes them.</p>}
      {msg && <p className="msg-ok" role="status">{msg}</p>}

      {tab === 'activity' ? (
        <div className="panel">
          <h2>Recent admin activity</h2>
          {log.length === 0 ? <p className="muted">Nothing recorded yet.</p> : (
            <ul className="audit">{log.map((e, i) => <li key={i}><time dateTime={e.at}>{e.at.slice(0, 16).replace('T', ' ')}</time> <strong>{e.by}</strong> {e.action} <code>{e.target}</code></li>)}</ul>
          )}
        </div>
      ) : (
        <div className="learn-admin">
          <div className="panel">
            {tab === 'chapters' && (
              <label className="select-label">Course
                <select value={courseId} onChange={(e) => { setParent({ ...parent, course: e.target.value }); setEditing(null); }}>
                  {data.courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </label>
            )}
            {tab === 'lessons' && (
              <>
                <label className="select-label">Course
                  <select value={courseId} onChange={(e) => { setParent({ ...parent, course: e.target.value, chapter: '' }); setEditing(null); }}>
                    {data.courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </label>
                <label className="select-label" style={{ marginTop: 8 }}>Chapter
                  <select value={chapterSel} onChange={(e) => { setParent({ ...parent, chapter: e.target.value }); setEditing(null); }}>
                    {chaptersHere.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </label>
              </>
            )}
            <div style={{ margin: '12px 0' }}><button className="btn btn-primary" onClick={startNew} disabled={tab === 'technologies' && !admin}>New {tab.slice(0, -1)}</button></div>
            <ul className="item-list">
              {list.length === 0 && <li className="muted">Nothing here yet.</li>}
              {list.map((it, i) => (
                <li key={it.id} className={editing?.id === it.id && !isNew ? 'sel' : ''}>
                  <button className="item-main" onClick={() => { setEditing({ ...it }); setIsNew(false); setMsg(''); }}>
                    <span>{it.title ?? it.name}</span>
                    <span className={`pill-status ${it.status}`}>{it.status}</span>
                  </button>
                  {admin && (tab === 'chapters' || tab === 'lessons') && (
                    <span className="mv">
                      <button className="btn" aria-label="Move up" disabled={i === 0} onClick={() => move(it, -1)}>↑</button>
                      <button className="btn" aria-label="Move down" disabled={i === list.length - 1} onClick={() => move(it, 1)}>↓</button>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="panel">
            {!editing ? <p className="muted">Choose an item, or create a new one.</p> : (
              <form className="form" onSubmit={save} style={{ maxWidth: 'none' }}>
                <h2>{isNew ? `New ${tab.slice(0, -1)}` : 'Edit'}</h2>
                {!canEdit(editing) && <p className="msg-error">This is published. Only an admin can change it.</p>}
                <label>Title or name
                  <input required value={editing.title ?? editing.name ?? ''} onChange={(e) => { const v = e.target.value; set(tab === 'technologies' ? 'name' : 'title', v); if (isNew) set('id', slugify(v)); }} />
                </label>
                <label>Id (used in the web address)
                  <input required value={editing.id} disabled={!isNew} onChange={(e) => set('id', slugify(e.target.value))} />
                </label>
                {tab === 'courses' && (
                  <>
                    <label>Technology<select value={editing.techId} onChange={(e) => set('techId', e.target.value)}>{data.technologies.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
                    <label>Category<select value={editing.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}</select></label>
                    <label>Difficulty<select value={editing.difficulty} onChange={(e) => set('difficulty', e.target.value)}><option>beginner</option><option>intermediate</option><option>advanced</option></select></label>
                    <label>Minutes<input type="number" min={0} value={editing.minutes} onChange={(e) => set('minutes', Number(e.target.value))} /></label>
                  </>
                )}
                {tab === 'technologies' && (
                  <label>Category<select value={editing.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}</select></label>
                )}
                {(tab === 'courses' || tab === 'chapters') && (
                  <>
                    <label>Description<textarea rows={3} value={editing.description} onChange={(e) => set('description', e.target.value)} /></label>
                    <label>Learning objectives (one per line)<textarea rows={4} value={(editing.objectives ?? []).join('\n')} onChange={(e) => set('objectives', e.target.value.split('\n'))} /></label>
                  </>
                )}
                {tab === 'lessons' && (
                  <>
                    <label>One-line summary<input value={editing.summary ?? ''} onChange={(e) => set('summary', e.target.value)} /></label>
                    <div className="lesson-edit">
                      <label>Lesson text
                        <textarea rows={22} value={editing.body} onChange={(e) => set('body', e.target.value)} spellCheck style={{ fontFamily: 'var(--mono)', fontSize: 14 }} />
                      </label>
                      <div><strong>Preview</strong><div className="preview"><LessonBody body={editing.body} /></div></div>
                    </div>
                    <p className="muted" style={{ fontSize: 13 }}>Use ## headings, - lists, ```language code blocks, and &gt; Tip: / &gt; Mistake: / &gt; Important: notes. Write in your own words and cite sources.</p>
                  </>
                )}
                <label>Status
                  <select value={editing.status} onChange={(e) => set('status', e.target.value)}>
                    <option value="draft">Draft (hidden)</option>
                    <option value="published" disabled={!admin}>Published (live)</option>
                  </select>
                </label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="btn btn-primary" disabled={!canEdit(editing)}>Save</button>
                  {admin && !isNew && <button type="button" className="btn danger" onClick={() => remove(editing)}>Delete</button>}
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
