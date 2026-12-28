'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Select from '../Select';

type State = 'missing' | 'draft' | 'approved' | 'outdated';
type Row = { kind: string; id: string; title: string; chapter?: string; state: State; status: string };
type Val = string | string[];

async function call(url: string, method = 'GET', body?: unknown) {
  const r = await fetch(url, { method, cache: 'no-store', headers: body ? { 'content-type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, ...j } as any;
}

const LABEL: Record<State, string> = { missing: 'Not translated', draft: 'Draft, needs review', approved: 'Approved', outdated: 'English changed' };
const KIND: Record<string, string> = { course: 'Course', chapter: 'Chapter', lesson: 'Lesson', exercise: 'Practice', question: 'Question' };
const FIELD: Record<string, string> = {
  title: 'Title', description: 'Description', objectives: 'Objectives', summary: 'Summary', body: 'Lesson text', instructions: 'Instructions', hints: 'Hints',
  stepTasks: 'Terminal tasks', stepHints: 'Terminal hints', stepWrong: 'Terminal “wrong command” messages', prompt: 'Question', explanation: 'Explanation', options: 'Answer options',
};

/** French course content: draft with the AI, review next to the English, approve. Learners see French only after approval. */
export default function TranslationsPanel({ admin }: { admin: boolean }) {
  const [courses, setCourses] = useState<{ id: string; title: string }[]>([]);
  const [courseId, setCourseId] = useState('');
  const [view, setView] = useState<{ items: Row[]; counts: Record<State, number>; ai: boolean } | null>(null);
  const [open, setOpen] = useState<{ kind: string; id: string } | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const stop = useRef(false);

  useEffect(() => { call('/api/manage/learn/translations').then((r) => { setCourses(r.courses ?? []); if (r.courses?.[0]) setCourseId(r.courses[0].id); }); }, []);
  const load = useCallback(async () => { if (!courseId) return; const r = await call(`/api/manage/learn/translations?course=${encodeURIComponent(courseId)}`); if (r.ok) setView(r); else setMsg(r.error || 'Could not load.'); }, [courseId]);
  useEffect(() => { setView(null); setOpen(null); load(); }, [load]);

  // One request per item keeps each call short. Stops on the first error (for example a missing AI key or the daily limit).
  async function draftAll(rows: Row[]) {
    stop.current = false; setBusy(true); setMsg('');
    let done = 0;
    for (const r of rows) {
      if (stop.current) break;
      setMsg(`Translating ${done + 1} of ${rows.length}: ${r.title.slice(0, 50)}…`);
      const res = await call('/api/manage/learn/translations', 'POST', { action: 'generate', kind: r.kind, id: r.id, lang: 'fr' });
      if (!res.ok) { setMsg(`Stopped after ${done} of ${rows.length}. ${res.error || 'Could not translate.'}`); setBusy(false); load(); return; }
      done++;
    }
    setBusy(false); setMsg(stop.current ? `Stopped after ${done} of ${rows.length}.` : `Drafted ${done} item${done === 1 ? '' : 's'}. Review them, then approve.`); load();
  }
  async function approveAll(rows: Row[]) {
    if (!window.confirm(`Approve ${rows.length} French draft${rows.length === 1 ? '' : 's'}? French learners will see them straight away. Only do this after reviewing.`)) return;
    setBusy(true); setMsg('');
    let done = 0;
    for (const r of rows) {
      const res = await call('/api/manage/learn/translations', 'POST', { action: 'approve', kind: r.kind, id: r.id });
      if (!res.ok) { setMsg(`Stopped after ${done}. ${res.error}`); break; }
      done++;
    }
    setBusy(false); if (done === rows.length) setMsg(`Approved ${done}.`); load();
  }

  if (open) return <Review kind={open.kind} id={open.id} admin={admin} aiReady={!!view?.ai} back={() => { setOpen(null); load(); }} />;
  const rows = view?.items ?? [];
  const need = rows.filter((r) => r.state === 'missing' || r.state === 'outdated');
  const drafts = rows.filter((r) => r.state === 'draft');
  return (
    <>
      <p className="muted" style={{ marginTop: 0 }}>French versions are kept next to the English and never replace it. A learner who chose French sees a French item only once an admin has approved it and the English has not changed since. Everything else stays in English.</p>
      <div className="user-filters">
        <label>Course<Select value={courseId} onChange={(e) => setCourseId(e.target.value)}>{courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</Select></label>
      </div>
      {msg && <p className="msg-ok" role="status">{msg}</p>}
      {!view ? <p className="muted">Loading…</p> : (
        <>
          <p>{(['approved', 'draft', 'outdated', 'missing'] as State[]).map((s) => `${view.counts[s]} ${LABEL[s].toLowerCase()}`).join(' · ')}</p>
          <p className="admin-actions" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn btn-sm btn-primary" disabled={busy || need.length === 0 || !view.ai} onClick={() => draftAll(need)}>Draft French for {need.length} item{need.length === 1 ? '' : 's'} with AI</button>
            {admin && <button className="btn btn-sm" disabled={busy || drafts.length === 0} onClick={() => approveAll(drafts)}>Approve all {drafts.length} drafts</button>}
            {busy && <button className="btn btn-sm" onClick={() => { stop.current = true; }}>Stop</button>}
          </p>
          {!view.ai && <p className="muted">AI drafting is off: add GEMINI_API_KEY in the hosting settings. You can still write French by hand in each item.</p>}
          {!admin && <p className="muted">You can draft and edit. An admin approves.</p>}
          <div className="table-scroll">
            <table className="an-table">
              <thead><tr><th>Type</th><th>Item</th><th>Chapter</th><th>French</th><th /></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.kind + r.id}>
                    <td>{KIND[r.kind]}</td><td>{r.title}</td><td className="muted">{r.kind === 'course' ? '' : r.chapter}</td>
                    <td><span className={`pill-status ${r.state === 'approved' ? 'published' : ''}`}>{LABEL[r.state]}</span></td>
                    <td><button className="btn btn-sm" onClick={() => setOpen({ kind: r.kind, id: r.id })}>{r.state === 'missing' ? 'Translate' : 'Review'}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

function Review({ kind, id, admin, aiReady, back }: { kind: string; id: string; admin: boolean; aiReady: boolean; back: () => void }) {
  const [d, setD] = useState<any>(null);
  const [fields, setFields] = useState<Record<string, Val>>({});
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const r = await call(`/api/manage/learn/translations?kind=${kind}&id=${encodeURIComponent(id)}`);
    if (!r.ok) return setErr(r.error || 'Could not load.');
    setD(r); setFields(r.fields ?? Object.fromEntries(Object.entries(r.source as Record<string, Val>).map(([k, v]) => [k, Array.isArray(v) ? v.map(() => '') : ''])));
  }, [kind, id]);
  useEffect(() => { load(); }, [load]);
  async function act(action: string, extra: object = {}) {
    setBusy(true); setErr(''); setMsg('');
    const r = await call('/api/manage/learn/translations', 'POST', { action, kind, id, lang: 'fr', ...extra });
    setBusy(false);
    if (!r.ok) return setErr(r.error || 'Could not do that.');
    setMsg(action === 'approve' ? 'Approved. French learners now see this.' : action === 'unapprove' ? 'Back to draft. Learners see English again.' : action === 'save' ? 'Saved as a draft. It needs approving again.' : 'French draft ready. Check it below, then approve.');
    load();
  }
  if (err && !d) return <><button className="btn btn-sm" onClick={back}>← Back</button><p className="msg-error">{err}</p></>;
  if (!d) return <p className="muted">Loading…</p>;
  const setVal = (k: string, v: Val) => setFields((f) => ({ ...f, [k]: v }));
  const keys = Object.keys(d.source as Record<string, Val>);
  const state: State = d.state;
  return (
    <>
      <button className="btn btn-sm" onClick={back}>← All items</button>
      <h3 style={{ marginTop: 16 }}>{KIND[kind]} <span className={`pill-status ${state === 'approved' ? 'published' : ''}`}>{LABEL[state]}</span></h3>
      {d.by && <p className="muted" style={{ marginTop: 0 }}>{d.by.source === 'ai' ? 'Drafted by the AI' : 'Written by hand'} · {d.by.updatedBy} · {String(d.by.updatedAt).slice(0, 10)}{d.by.reviewedBy ? ` · approved by ${d.by.reviewedBy}` : ''}</p>}
      {state === 'outdated' && <p className="msg-error">The English text changed after this was translated, so learners see English. Translate again or edit the French, then approve.</p>}
      {msg && <p className="msg-ok" role="status">{msg}</p>}
      {err && <p className="msg-error" role="alert">{err}</p>}
      <p style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="btn btn-sm" disabled={busy || !aiReady} onClick={() => act('generate', { force: true })}>{d.fields ? 'Translate again with AI' : 'Draft with AI'}</button>
        <button className="btn btn-sm btn-primary" disabled={busy || !d.fields} onClick={() => act('save', { fields })}>Save my edits</button>
        {admin && state !== 'approved' && state !== 'missing' && state !== 'outdated' && <button className="btn btn-sm btn-primary" disabled={busy} onClick={() => act('approve')}>Approve for learners</button>}
        {admin && state === 'approved' && <button className="btn btn-sm" disabled={busy} onClick={() => act('unapprove')}>Take back to draft</button>}
      </p>
      {!d.fields && <p className="muted">Nothing in French yet. Draft it with AI, or type it below and save. Code blocks must stay exactly as in the English.</p>}
      {keys.map((k) => {
        const en = d.source[k] as Val, fr = fields[k];
        const long = k === 'body' || k === 'instructions';
        return (
          <section key={k} style={{ margin: '18px 0' }}>
            <h4 style={{ margin: '0 0 6px' }}>{FIELD[k] ?? k}</h4>
            {Array.isArray(en) ? en.map((x, i) => (
              <div key={i} className="an-grid" style={{ marginBottom: 6 }}>
                <p style={{ margin: 0, whiteSpace: 'pre-wrap' }} lang="en">{x || <span className="muted">(empty)</span>}</p>
                <textarea rows={2} lang="fr" value={(fr as string[] | undefined)?.[i] ?? ''} disabled={!x.trim()} onChange={(e) => { const a = [...((fr as string[]) ?? en.map(() => ''))]; a[i] = e.target.value; setVal(k, a); }} aria-label={`${FIELD[k] ?? k} ${i + 1}, French`} />
              </div>
            )) : (
              <div className="an-grid">
                <div><span className="muted" style={{ fontSize: 12 }}>English</span><div style={{ margin: 0, whiteSpace: 'pre-wrap', maxHeight: long ? 420 : undefined, overflow: 'auto', padding: '8px 0' }} lang="en">{en}</div></div>
                <div><span className="muted" style={{ fontSize: 12 }}>Français</span><textarea rows={long ? 18 : 3} lang="fr" style={{ width: '100%' }} value={(fr as string) ?? ''} onChange={(e) => setVal(k, e.target.value)} aria-label={`${FIELD[k] ?? k}, French`} /></div>
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
