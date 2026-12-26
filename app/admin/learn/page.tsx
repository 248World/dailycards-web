'use client';

import Select from '@/components/Select';
import Link from 'next/link';
import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import CodeRunner from '@/components/CodeRunner';
import LessonBody from '@/components/LessonBody';
import type { Chapter, Course, Lesson, Technology } from '@/lib/learn/types';
import { CATEGORIES, CATEGORY_LABEL } from '@/lib/learn/validate';

type Kind = 'courses' | 'chapters' | 'lessons' | 'technologies' | 'questions' | 'exercises';
type Tab = Kind | 'assessments' | 'ai' | 'activity' | 'analytics';
type Stat = { chapterId: string; title: string; approved: number; needed: number; ready: boolean; attempts: number; passRate: number | null; avgPct: number | null };
type Item = Record<string, any>;
type Audit = { at: string; by: string; action: string; target: string };

async function call(url: string, method = 'GET', body?: unknown) {
  const r = await fetch(url, { method, headers: body ? { 'content-type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, ...j } as any;
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const byOrder = (a: Item, b: Item) => a.order - b.order || a.id.localeCompare(b.id);

type Analytics = {
  learners: { registered: number; guests: number; newWeek: number; newMonth: number; onBoard: number };
  active: { day: number; week: number; month: number };
  completions: { lessons: number; exercises: number; assessmentsPassed: number; chapters: number };
  perDay: { day: string; active: number; lessons: number }[];
  perCourse: { courseId: string; learners: number; lessonsDone: number }[];
  at: string;
};

function AnalyticsView({ a }: { a: Analytics }) {
  const tile = (n: number, label: string) => <div className="an-tile" key={label}><b>{n.toLocaleString()}</b><span>{label}</span></div>;
  const max = Math.max(1, ...a.perDay.map((d) => d.active));
  return (
    <>
      <div className="an-tiles">
        {tile(a.learners.registered, 'Registered learners')}{tile(a.learners.guests, 'Free learners')}{tile(a.learners.newWeek, 'New this week')}{tile(a.learners.newMonth, 'New this month')}
        {tile(a.active.day, 'Active today')}{tile(a.active.week, 'Active, 7 days')}{tile(a.active.month, 'Active, 30 days')}{tile(a.learners.onBoard, 'On the leaderboard')}
      </div>
      <h3>Active learners, last 14 days</h3>
      <div className="an-bars" role="img" aria-label={`Daily active learners, last 14 days: ${a.perDay.map((d) => d.active).join(', ')}`}>
        {a.perDay.map((d) => <div key={d.day} className="an-bar" style={{ height: `${(d.active / max) * 100}%` }} title={`${d.day}: ${d.active} active, ${d.lessons} lessons`} />)}
      </div>
      <div className="an-axis" aria-hidden="true">{a.perDay.map((d) => <span key={d.day}>{d.day.slice(8)}</span>)}</div>
      <h3>Completions</h3>
      <div className="an-tiles">{tile(a.completions.lessons, 'Lessons')}{tile(a.completions.exercises, 'Exercises')}{tile(a.completions.assessmentsPassed, 'Assessments passed')}{tile(a.completions.chapters, 'Chapters')}</div>
      <h3>By course</h3>
      {a.perCourse.length === 0 ? <p className="muted">No learning activity yet.</p> : (
        <table className="an-table"><thead><tr><th>Course</th><th>Learners</th><th>Lessons done</th></tr></thead>
          <tbody>{a.perCourse.map((c) => <tr key={c.courseId}><td><code>{c.courseId}</code></td><td>{c.learners}</td><td>{c.lessonsDone}</td></tr>)}</tbody></table>
      )}
      <p className="muted" style={{ fontSize: 13 }}>Counts only: no names or emails. Refreshed every few minutes (as of {a.at.slice(0, 16).replace('T', ' ')} UTC).</p>
    </>
  );
}

export default function AdminLearn() {
  const [me, setMe] = useState<{ username: string; role: 'admin' | 'writer' } | null | undefined>(undefined);
  const [tab, setTab] = useState<Tab>('courses');
  const [data, setData] = useState<Record<Kind, Item[]>>({ courses: [], chapters: [], lessons: [], technologies: [], questions: [], exercises: [] });
  const [parent, setParent] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<Item | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [msg, setMsg] = useState('');
  const [log, setLog] = useState<Audit[]>([]);
  const [an, setAn] = useState<Analytics | null>(null);
  const [ai, setAi] = useState<{ configured: boolean | null; kind: string; chapterId: string; topic: string; notes: string; count: number; busy: boolean; msg: string; made: { kind: string; id: string; title: string }[] }>({ configured: null, kind: 'lesson', chapterId: '', topic: '', notes: '', count: 5, busy: false, msg: '', made: [] });
  const [stats, setStats] = useState<{ chapters: Stat[]; alerts: { id: string; message: string; at: string }[] }>({ chapters: [], alerts: [] });

  const load = useCallback(async () => {
    const kinds: Kind[] = ['technologies', 'courses', 'chapters', 'lessons', 'questions', 'exercises'];
    const res = await Promise.all(kinds.map((k) => call(`/api/manage/learn/${k}`)));
    const next = { ...data } as Record<Kind, Item[]>;
    kinds.forEach((k, i) => { next[k] = (res[i].items ?? []).sort(byOrder); });
    setData(next);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { (async () => { const r = await call('/api/auth/me'); setMe(r.user ?? null); if (r.user) load(); })(); }, [load]);
  useEffect(() => { if (tab === 'assessments' || tab === 'chapters' || tab === 'questions') call('/api/manage/learn/assessment-stats').then((r) => r.chapters && setStats(r)); }, [tab, data.questions.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (tab === 'ai') call('/api/manage/learn/ai').then((r) => setAi((a) => ({ ...a, configured: !!r.configured }))); }, [tab]); // eslint-disable-line react-hooks/exhaustive-deps
  async function generate() {
    setAi((a) => ({ ...a, busy: true, msg: '', made: [] }));
    const r = await call('/api/manage/learn/ai', 'POST', { kind: ai.kind, chapterId: ai.chapterId, topic: ai.topic, notes: ai.notes, count: ai.count });
    setAi((a) => ({ ...a, busy: false, msg: r.created ? `Saved ${r.created.length} draft${r.created.length === 1 ? '' : 's'}${r.skipped ? ` (${r.skipped} unusable ${r.skipped === 1 ? 'one was' : 'ones were'} skipped)` : ''}. Nothing is live until an admin reviews and publishes it.` : r.error || 'Could not generate.', made: r.created ?? [] }));
    if (r.created) load();
  }
  useEffect(() => { if (tab === 'analytics' && me?.role === 'admin') call('/api/manage/learn/analytics').then((r) => setAn(r.error ? null : r)); }, [tab, me]);
  useEffect(() => { if (tab === 'activity' && me?.role === 'admin') call('/api/manage/learn/audit').then((r) => setLog(r.entries ?? [])); }, [tab, me]);

  const admin = me?.role === 'admin';
  const courseId = parent.course ?? data.courses[0]?.id ?? '';
  const chapterId = parent.chapter ?? '';
  const chaptersHere = data.chapters.filter((c) => c.courseId === courseId);
  const chapterSel = chaptersHere.some((c) => c.id === chapterId) ? chapterId : chaptersHere[0]?.id ?? '';

  const list: Item[] = useMemo(() => {
    if (tab === 'chapters') return data.chapters.filter((c) => c.courseId === courseId);
    if (tab === 'lessons') return data.lessons.filter((l) => l.chapterId === chapterSel);
    if (tab === 'questions') return data.questions.filter((q) => q.chapterId === chapterSel);
    if (tab === 'exercises') return data.exercises.filter((x) => x.chapterId === chapterSel);
    return tab === 'activity' || tab === 'analytics' || tab === 'assessments' || tab === 'ai' ? [] : data[tab];
  }, [tab, data, courseId, chapterSel]);

  function startNew() {
    setIsNew(true); setMsg('');
    const order = list.length + 1;
    if (tab === 'courses') setEditing({ id: '', techId: data.technologies[0]?.id ?? '', title: '', description: '', category: 'web', difficulty: 'beginner', objectives: [], minutes: 60, order, status: 'draft' });
    if (tab === 'chapters') setEditing({ id: '', courseId, title: '', description: '', objectives: [], order, status: 'draft' });
    if (tab === 'lessons') setEditing({ id: '', chapterId: chapterSel, title: '', summary: '', body: '## Heading\n\nWrite the lesson here.', order, status: 'draft' });
    if (tab === 'questions') setEditing({ id: '', chapterId: chapterSel, kind: 'multiple_choice', prompt: '', code: '', options: ['', '', '', ''], correct: 'a', explanation: '', difficulty: 'beginner', status: 'draft' });
    if (tab === 'exercises') setEditing({ id: '', chapterId: chapterSel, title: '', instructions: '## The task\n\nDescribe what the learner should write.', language: 'javascript', kind: 'code', steps: [], starter: '// Write your code here\n', solution: '', hints: [], tests: [{ name: '', check: '' }], required: true, order, status: 'draft' });
    if (tab === 'technologies') setEditing({ id: '', name: '', category: 'web', order, status: 'draft' });
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!editing || tab === 'activity' || tab === 'analytics' || tab === 'assessments' || tab === 'ai') return;
    const payload = tab === 'questions' && isNew ? { ...editing, id: `${slugify(editing.prompt).slice(0, 48)}-${Math.random().toString(36).slice(2, 6)}` } : editing;
    const r = await call(`/api/manage/learn/${tab}`, 'POST', payload);
    if (!r.ok) return setMsg(r.error || 'Could not save.');
    const live = r.item.status === 'published' || r.item.status === 'approved';
    setMsg(`Saved. ${live ? 'It is live.' : 'It is a draft and not visible to learners.'}`);
    setEditing(tab === 'questions' ? { ...r.item, options: r.item.options.map((o: Item) => o.text) } : r.item); setIsNew(false); load();
  }

  async function remove(it: Item) {
    if (tab === 'activity' || tab === 'analytics' || tab === 'assessments' || tab === 'ai' || !confirm(`Delete "${it.title ?? it.name ?? it.prompt ?? it.id}" permanently?`)) return;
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
  const canEdit = (it: Item) => admin || (it.status !== 'published' && it.status !== 'approved' && it.status !== 'retired');
  const tabs: [Tab, string][] = [['courses', 'Courses'], ['chapters', 'Chapters'], ['lessons', 'Lessons'], ['questions', 'Questions'], ['exercises', 'Exercises'], ['technologies', 'Technologies'], ['assessments', 'Assessments'], ['ai', 'AI assistant'], ...(admin ? [['analytics', 'Analytics'] as [Tab, string], ['activity', 'Activity'] as [Tab, string]] : [])];

  return (
    <div className="wrap">
      <header className="top" style={{ padding: '22px 0' }}>
        <div className="logo"><span className="dot" aria-hidden="true" />Course content</div>
        <div className="admin-actions"><Link className="btn btn-sm" href="/admin">Daily cards admin</Link><Link className="btn btn-sm" href="/">View site</Link></div>
      </header>

      <div className="filters" role="group" aria-label="Content type">
        {tabs.map(([t, label]) => <button key={t} className="chipbtn" aria-pressed={tab === t} onClick={() => { setTab(t); setEditing(null); setMsg(''); }}>{label}</button>)}
      </div>
      {!admin && <p className="muted">You can write drafts. An admin publishes them.</p>}
      {msg && <p className="msg-ok" role="status">{msg}</p>}

      {tab === 'ai' ? (
        <div className="panel">
          <h2>AI assistant</h2>
          <p className="muted">Drafts a lesson, or quiz questions based on the chapter&apos;s lessons. Everything it writes is saved as a <strong>draft</strong> marked &quot;AI draft&quot;. Read it, fix it, and only then publish or approve it. AI can be wrong, so check every fact and every answer.</p>
          {ai.configured === false && <p className="msg-error">Not set up yet: add <code>GEMINI_API_KEY</code> (free from Google AI Studio) in the Vercel environment variables, then redeploy.</p>}
          <form className="form" style={{ maxWidth: 640 }} onSubmit={(e) => { e.preventDefault(); generate(); }}>
            <label>Chapter
              <Select required value={ai.chapterId} onChange={(e) => setAi({ ...ai, chapterId: e.target.value })}>
                <option value="">Choose a chapter…</option>
                {data.chapters.map((c) => <option key={c.id} value={c.id}>{data.courses.find((x) => x.id === c.courseId)?.title} – {c.title}</option>)}
              </Select>
            </label>
            <label>Draft
              <Select value={ai.kind} onChange={(e) => setAi({ ...ai, kind: e.target.value })}>
                <option value="lesson">A lesson</option>
                <option value="questions">Quiz questions (from this chapter&apos;s lessons)</option>
              </Select>
            </label>
            {ai.kind === 'lesson' ? (
              <>
                <label>Lesson topic<input required minLength={3} maxLength={200} value={ai.topic} onChange={(e) => setAi({ ...ai, topic: e.target.value })} placeholder="For example: How loops repeat code" /></label>
                <label>Notes for the AI (optional)<textarea rows={4} maxLength={3000} value={ai.notes} onChange={(e) => setAi({ ...ai, notes: e.target.value })} placeholder="Points to cover, level of the learner, examples to use" /></label>
              </>
            ) : (
              <label>How many questions (1–10)<input type="number" min={1} max={10} value={ai.count} onChange={(e) => setAi({ ...ai, count: Number(e.target.value) })} /></label>
            )}
            <div><button className="btn btn-primary" disabled={ai.busy || ai.configured === false || !ai.chapterId}>{ai.busy ? 'Drafting… this can take up to a minute' : 'Create draft'}</button></div>
          </form>
          {ai.msg && <p className={ai.made.length ? 'msg-ok' : 'msg-error'} role="status">{ai.msg}</p>}
          {ai.made.length > 0 && <ul>{ai.made.map((m) => <li key={m.id}>{m.title}</li>)}<li className="muted">Find them in the {ai.kind === 'lesson' ? 'Lessons' : 'Questions'} tab, in the chapter you chose.</li></ul>}
        </div>
      ) : tab === 'assessments' ? (
        <div className="panel">
          <h2>Assessments</h2>
          {stats.alerts.length > 0 && (
            <div className="note note-mistake"><strong>Question banks need attention</strong>{stats.alerts.map((a) => <p key={a.id}>{a.message}</p>)}</div>
          )}
          {stats.chapters.length === 0 ? <p className="muted">No chapter has an assessment yet. Turn one on in a chapter once it has enough approved questions.</p> : (
            <table className="stat-table"><thead><tr><th>Chapter</th><th>Approved questions</th><th>Attempts</th><th>Pass rate</th><th>Average</th></tr></thead>
              <tbody>{stats.chapters.map((c) => (
                <tr key={c.chapterId}><td>{c.title}</td><td className={c.ready ? '' : 'msg-error'}>{c.approved} / {c.needed} needed</td><td>{admin ? c.attempts : '–'}</td><td>{admin && c.passRate !== null ? `${c.passRate}%` : '–'}</td><td>{admin && c.avgPct !== null ? `${c.avgPct}%` : '–'}</td></tr>
              ))}</tbody></table>
          )}
        </div>
      ) : tab === 'analytics' ? (
        <div className="panel">
          <h2>Analytics</h2>
          {!an ? <p className="muted">Loading…</p> : <AnalyticsView a={an} />}
        </div>
      ) : tab === 'activity' ? (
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
                <Select value={courseId} onChange={(e) => { setParent({ ...parent, course: e.target.value }); setEditing(null); }}>
                  {data.courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </Select>
              </label>
            )}
            {(tab === 'lessons' || tab === 'questions' || tab === 'exercises') && (
              <>
                <label className="select-label">Course
                  <Select value={courseId} onChange={(e) => { setParent({ ...parent, course: e.target.value, chapter: '' }); setEditing(null); }}>
                    {data.courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </Select>
                </label>
                <label className="select-label" style={{ marginTop: 8 }}>Chapter
                  <Select value={chapterSel} onChange={(e) => { setParent({ ...parent, chapter: e.target.value }); setEditing(null); }}>
                    {chaptersHere.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </Select>
                </label>
              </>
            )}
            <div style={{ margin: '12px 0' }}><button className="btn btn-primary" onClick={startNew} disabled={tab === 'technologies' && !admin}>New {tab === 'questions' ? 'question' : tab.slice(0, -1)}</button></div>
            <ul className="item-list">
              {list.length === 0 && <li className="muted">Nothing here yet.</li>}
              {list.map((it, i) => (
                <li key={it.id} className={editing?.id === it.id && !isNew ? 'sel' : ''}>
                  <button className="item-main" onClick={() => { setEditing(tab === 'questions' ? { ...it, options: it.options.map((o: Item) => o.text) } : { ...it }); setIsNew(false); setMsg(''); }}>
                    <span>{it.title ?? it.name ?? it.prompt}{it.source === 'ai' && <span className="state state-in_progress" style={{ marginLeft: 8 }}>AI draft</span>}</span>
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
                {tab !== 'questions' && <label>Title or name
                  <input required value={editing.title ?? editing.name ?? ''} onChange={(e) => { const v = e.target.value; set(tab === 'technologies' ? 'name' : 'title', v); if (isNew) set('id', slugify(v)); }} />
                </label>}
                {tab !== 'questions' && <label>Id (used in the web address)
                  <input required value={editing.id} disabled={!isNew} onChange={(e) => set('id', slugify(e.target.value))} />
                </label>}
                {tab === 'courses' && (
                  <>
                    <label>Technology<Select value={editing.techId} onChange={(e) => set('techId', e.target.value)}>{data.technologies.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</Select></label>
                    <label>Category<Select value={editing.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}</Select></label>
                    <label>Difficulty<Select value={editing.difficulty} onChange={(e) => set('difficulty', e.target.value)}><option>beginner</option><option>intermediate</option><option>advanced</option></Select></label>
                    <label>Minutes<input type="number" min={0} value={editing.minutes} onChange={(e) => set('minutes', Number(e.target.value))} /></label>
                  </>
                )}
                {tab === 'technologies' && (
                  <label>Category<Select value={editing.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}</Select></label>
                )}
                {(tab === 'courses' || tab === 'chapters') && (
                  <>
                    <label>Description<textarea rows={3} value={editing.description} onChange={(e) => set('description', e.target.value)} /></label>
                    <label>Learning objectives (one per line)<textarea rows={4} value={(editing.objectives ?? []).join('\n')} onChange={(e) => set('objectives', e.target.value.split('\n'))} /></label>
                  </>
                )}
                {tab === 'chapters' && admin && (
                  <fieldset style={{ border: '1px solid var(--border, #ddd)', borderRadius: 8, padding: 12 }}>
                    <legend>Assessment</legend>
                    <label style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}><input type="checkbox" checked={!!editing.hasAssessment} onChange={(e) => set('hasAssessment', e.target.checked)} /> Learners must pass an assessment to finish this chapter</label>
                    <label>Questions per attempt (3–20)<input type="number" min={3} max={20} value={editing.questionCount ?? 5} onChange={(e) => set('questionCount', Number(e.target.value))} /></label>
                    <label>Pass mark % (default 80)<input type="number" min={50} max={100} value={editing.passMark ?? 80} onChange={(e) => set('passMark', Number(e.target.value))} /></label>
                    <p className="muted" style={{ fontSize: 13 }}>Needs at least as many approved questions as questions per attempt; more gives learners fresh questions each retry (see the Assessments tab).</p>
                  </fieldset>
                )}
                {tab === 'exercises' && (
                  <label>Exercise type
                    <Select value={editing.kind ?? 'code'} disabled={!isNew} onChange={(e) => set('kind', e.target.value)}>
                      <option value="code">JavaScript code (runs in the browser)</option>
                      <option value="terminal">Guided terminal (commands checked on the server)</option>
                    </Select>
                  </label>
                )}
                {tab === 'exercises' && editing.kind === 'terminal' && (
                  <>
                    <label>Introduction (same format as lessons)<textarea rows={5} value={editing.instructions} onChange={(e) => set('instructions', e.target.value)} /></label>
                    <fieldset style={{ border: '1px solid var(--border, #ddd)', borderRadius: 8, padding: 12 }}>
                      <legend>Steps, in order</legend>
                      <p className="muted" style={{ fontSize: 13 }}>Each step is a task. Make some of them real problems (an error to diagnose, a missing setting). Accepted commands: one per line; <code>*</code> matches one word and <code>**</code> matches anything. Learners never see the accepted commands or outputs before finishing.</p>
                      {((editing.steps ?? []) as { task: string; accept: string[]; output: string; hint?: string; wrong?: string }[]).map((st, i) => {
                        const upd = (patch: object) => set('steps', editing.steps.map((x: Item, j: number) => (j === i ? { ...x, ...patch } : x)));
                        return (
                          <div key={i} style={{ display: 'grid', gap: 6, margin: '12px 0', paddingTop: 12, borderTop: i ? '1px solid rgba(20,20,19,.1)' : 'none' }}>
                            <strong>Step {i + 1}</strong>
                            <textarea rows={2} placeholder="Task shown to the learner" value={st.task} onChange={(e) => upd({ task: e.target.value })} />
                            <textarea rows={2} placeholder={'Accepted commands, one per line, e.g. flutter create *'} value={(st.accept ?? []).join('\n')} onChange={(e) => upd({ accept: e.target.value.split('\n') })} style={{ fontFamily: 'var(--mono)', fontSize: 13 }} />
                            <textarea rows={3} placeholder="What the terminal prints after a correct command" value={st.output} onChange={(e) => upd({ output: e.target.value })} style={{ fontFamily: 'var(--mono)', fontSize: 13 }} />
                            <input placeholder="Hint (optional)" value={st.hint ?? ''} onChange={(e) => upd({ hint: e.target.value })} />
                            <input placeholder="Message for a wrong command (optional)" value={st.wrong ?? ''} onChange={(e) => upd({ wrong: e.target.value })} />
                          </div>
                        );
                      })}
                      <div style={{ display: 'flex', gap: 8 }}>
                        {(editing.steps ?? []).length < 20 && <button type="button" className="btn" onClick={() => set('steps', [...(editing.steps ?? []), { task: '', accept: [], output: '' }])}>Add step</button>}
                        {(editing.steps ?? []).length > 0 && <button type="button" className="btn" onClick={() => set('steps', editing.steps.slice(0, -1))}>Remove last</button>}
                      </div>
                    </fieldset>
                    <label style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}><input type="checkbox" checked={editing.required !== false} onChange={(e) => set('required', e.target.checked)} /> Required before the chapter assessment</label>
                  </>
                )}
                {tab === 'exercises' && editing.kind !== 'terminal' && (
                  <>
                    <label>Instructions (same format as lessons)<textarea rows={8} value={editing.instructions} onChange={(e) => set('instructions', e.target.value)} /></label>
                    <label>Starter code<textarea rows={5} value={editing.starter} onChange={(e) => set('starter', e.target.value)} style={{ fontFamily: 'var(--mono)', fontSize: 14 }} /></label>
                    <label>Reference solution (shown to learners only after they finish)<textarea rows={5} value={editing.solution} onChange={(e) => set('solution', e.target.value)} style={{ fontFamily: 'var(--mono)', fontSize: 14 }} /></label>
                    <label>Hints (one per line)<textarea rows={3} value={(editing.hints ?? []).join('\n')} onChange={(e) => set('hints', e.target.value.split('\n'))} /></label>
                    <fieldset style={{ border: '1px solid var(--border, #ddd)', borderRadius: 8, padding: 12 }}>
                      <legend>Tests</legend>
                      <p className="muted" style={{ fontSize: 13 }}>Each check is JavaScript that runs after the learner&apos;s code. Use <code>assert(condition, &apos;message&apos;)</code>; <code>logs</code> holds what the code printed.</p>
                      {(editing.tests as { name: string; check: string }[]).map((t, i) => (
                        <div key={i} style={{ display: 'grid', gap: 6, margin: '8px 0' }}>
                          <input value={t.name} placeholder="Test name" onChange={(e) => set('tests', editing.tests.map((x: Item, j: number) => (j === i ? { ...x, name: e.target.value } : x)))} />
                          <textarea rows={2} value={t.check} placeholder="assert(logs.includes('Hello'), 'Print Hello')" onChange={(e) => set('tests', editing.tests.map((x: Item, j: number) => (j === i ? { ...x, check: e.target.value } : x)))} style={{ fontFamily: 'var(--mono)', fontSize: 13 }} />
                        </div>
                      ))}
                      <div style={{ display: 'flex', gap: 8 }}>
                        {editing.tests.length < 12 && <button type="button" className="btn" onClick={() => set('tests', [...editing.tests, { name: '', check: '' }])}>Add test</button>}
                        {editing.tests.length > 1 && <button type="button" className="btn" onClick={() => set('tests', editing.tests.slice(0, -1))}>Remove last</button>}
                      </div>
                    </fieldset>
                    <label style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}><input type="checkbox" checked={editing.required !== false} onChange={(e) => set('required', e.target.checked)} /> Required before the chapter assessment</label>
                    <fieldset style={{ border: '1px solid var(--border, #ddd)', borderRadius: 8, padding: 12 }}>
                      <legend>Check your tests against the solution</legend>
                      <p className="muted" style={{ fontSize: 13 }}>Run the reference solution against the tests before publishing. A broken test would block learners.</p>
                      <CodeRunner key={editing.id || "new"} starter={editing.solution} checks={editing.tests.filter((t: Item) => t.name && t.check)} />
                    </fieldset>
                  </>
                )}
                {tab === 'questions' && (
                  <>
                    <label>Question type
                      <Select value={editing.kind} onChange={(e) => { const k = e.target.value; set('kind', k); set('correct', k === 'true_false' ? 'true' : 'a'); }}>
                        <option value="multiple_choice">Multiple choice</option>
                        <option value="true_false">True / false</option>
                        <option value="code_output">What does this code output?</option>
                        <option value="conceptual">Conceptual</option>
                        <option value="reasoning">Reasoning</option>
                      </Select>
                    </label>
                    <label>Question<textarea rows={3} required value={editing.prompt} onChange={(e) => set('prompt', e.target.value)} /></label>
                    {(editing.kind === 'code_output' || editing.code) && (
                      <label>Code shown with the question<textarea rows={5} value={editing.code ?? ''} onChange={(e) => set('code', e.target.value)} style={{ fontFamily: 'var(--mono)', fontSize: 14 }} /></label>
                    )}
                    {editing.kind === 'true_false' ? (
                      <label>Correct answer
                        <Select value={editing.correct} onChange={(e) => set('correct', e.target.value)}><option value="true">True</option><option value="false">False</option></Select>
                      </label>
                    ) : (
                      <fieldset style={{ border: '1px solid var(--border, #ddd)', borderRadius: 8, padding: 12 }}>
                        <legend>Answer options — select the correct one</legend>
                        {(editing.options as string[]).map((o, i) => (
                          <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '6px 0' }}>
                            <input type="radio" name="correct" aria-label={`Option ${'abcdef'[i]} is correct`} checked={editing.correct === 'abcdef'[i]} onChange={() => set('correct', 'abcdef'[i])} />
                            <input style={{ flex: 1 }} value={o} placeholder={`Option ${'ABCDEF'[i]}`} onChange={(e) => set('options', (editing.options as string[]).map((x, j) => (j === i ? e.target.value : x)))} />
                          </div>
                        ))}
                        <div style={{ display: 'flex', gap: 8 }}>
                          {editing.options.length < 6 && <button type="button" className="btn" onClick={() => set('options', [...editing.options, ''])}>Add option</button>}
                          {editing.options.length > 2 && <button type="button" className="btn" onClick={() => { const n = editing.options.slice(0, -1); set('options', n); if ('abcdef'.indexOf(editing.correct) >= n.length) set('correct', 'a'); }}>Remove last</button>}
                        </div>
                      </fieldset>
                    )}
                    <label>Explanation (shown after the attempt)<textarea rows={3} value={editing.explanation ?? ''} onChange={(e) => set('explanation', e.target.value)} /></label>
                    <label>Difficulty<Select value={editing.difficulty} onChange={(e) => set('difficulty', e.target.value)}><option>beginner</option><option>intermediate</option><option>advanced</option></Select></label>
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
                  <Select value={editing.status} onChange={(e) => set('status', e.target.value)}>
                    <option value="draft">Draft (hidden)</option>
                    {tab === 'questions' ? (
                      <>
                        <option value="approved" disabled={!admin}>Approved (used in assessments)</option>
                        <option value="retired" disabled={!admin}>Retired (never used)</option>
                      </>
                    ) : <option value="published" disabled={!admin}>Published (live)</option>}
                  </Select>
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
