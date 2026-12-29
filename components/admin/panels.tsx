'use client';
import { useCallback, useEffect, useState } from 'react';
import Select from '../Select';
import { LiveBadge, TimeChart, useLive } from './charts';

async function get(url: string) {
  const r = await fetch(url, { cache: 'no-store' });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, ...j } as any;
}
const n = (x: number) => x.toLocaleString();
const date = (s?: string | null) => (s ? s.slice(0, 10) : '—');
const ago = (s?: string | null) => {
  if (!s) return 'Never';
  const d = Math.floor((Date.now() - Date.parse(s)) / 86400000);
  return d <= 0 ? 'Today' : d === 1 ? 'Yesterday' : d < 60 ? `${d} days ago` : date(s);
};

function Tile({ v, label, hint }: { v: number | string; label: string; hint?: string }) {
  return <div className="an-tile" title={hint}><b>{typeof v === 'number' ? n(v) : v}</b><span>{label}</span></div>;
}

/** Plain bar chart with a text alternative. Values only, no libraries. */
function Bars({ rows, label }: { rows: { key: string; value: number; tip?: string }[]; label: string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <>
      <div className="an-bars" role="img" aria-label={`${label}: ${rows.map((r) => `${r.key} ${r.value}`).join(', ')}`}>
        {rows.map((r) => <div key={r.key} className="an-bar" style={{ height: `${(r.value / max) * 100}%` }} title={r.tip ?? `${r.key}: ${r.value}`} />)}
      </div>
      <div className="an-axis" aria-hidden="true">{rows.map((r, i) => <span key={r.key}>{rows.length > 16 && i % 3 ? '' : r.key.slice(-2)}</span>)}</div>
    </>
  );
}

function HBars({ rows, empty = 'No data yet.' }: { rows: { label: string; count: number }[]; empty?: string }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  const total = Math.max(1, rows.reduce((t, r) => t + r.count, 0));
  if (!rows.length) return <p className="muted">{empty}</p>;
  return (
    <ul className="hbars">
      {rows.map((r) => <li key={r.label}><span className="hb-label">{r.label}</span><span className="hb-track"><span style={{ width: `${(r.count / max) * 100}%` }} /></span><span className="hb-n">{n(r.count)} <span className="hb-pct">{Math.round((r.count / total) * 100)}%</span></span></li>)}
    </ul>
  );
}

export function OverviewPanel() {
  const A = useLive<any>('/api/manage/learn/analytics');
  const T = useLive<any>('/api/manage/learn/traffic');
  const a = A.data, t = T.data;
  if (A.err && !a) return <p className="msg-error">{A.err}</p>;
  if (!a) return <p className="muted">Loading…</p>;
  const pass = a.assessments.submitted ? Math.round((a.assessments.passed / a.assessments.submitted) * 100) : null;
  return (
    <>
      <LiveBadge at={A.at} paused={A.paused} setPaused={(b) => { A.setPaused(b); T.setPaused(b); }} err={A.err} />
      <div className="an-tiles">
        <Tile v={a.learners.registered} label="Registered users" /><Tile v={a.learners.newWeek} label="New this week" hint={`${a.learners.newMonth} in the last 30 days`} />
        <Tile v={t ? t.totals.uniqueVisitors : '—'} label="Visitors, 30 days" hint="Unique visitors per day, added up" /><Tile v={a.learners.guests} label="Guest learners" />
        <Tile v={a.active.week} label="Active users, 7 days" hint={`${a.active.day} today, ${a.active.month} in 30 days`} /><Tile v={a.content.courses} label="Published courses" />
        <Tile v={a.content.chapters} label="Published chapters" /><Tile v={a.completions.lessons} label="Lessons completed" />
        <Tile v={a.assessments.submitted} label="Assessments submitted" /><Tile v={a.assessments.passed} label="Assessments passed" hint={pass === null ? undefined : `${pass}% pass rate`} />
        <Tile v={a.completions.exercises} label="Coding exercises done" />
      </div>
      <div className="an-grid">
        <section><h3>Registrations, last 14 days</h3><TimeChart kind="bars" label="Registrations per day" rows={a.signups.map((d: any) => ({ key: d.day, value: d.count, tip: `${d.day}: ${d.count} new` }))} /></section>
        <section><h3>Learning activity, last 14 days</h3><TimeChart label="Active learners per day" rows={a.perDay.map((d: any) => ({ key: d.day, value: d.active, tip: `${d.day}: ${d.active} active, ${d.lessons} lessons` }))} /></section>
        <section><h3>Visitors, last 30 days</h3>{t ? <TimeChart label="Visitors per day" rows={t.daily.map((d: any) => ({ key: d.day, value: d.visitors, tip: `${d.day}: ${d.visitors} visitors, ${d.views} views` }))} /> : <p className="muted">No visitor data yet.</p>}</section>
        <section><h3>Course engagement</h3>
          {a.perCourse.length === 0 ? <p className="muted">No learning activity yet.</p> : <HBars rows={a.perCourse.map((c: any) => ({ label: `${c.courseId} · ${c.lessonsDone} lessons`, count: c.learners }))} />}
          <p className="muted" style={{ fontSize: 13 }}>Learners who started each course.</p>
        </section>
        <section><h3>Assessment performance</h3>
          {a.assessments.submitted === 0 ? <p className="muted">No assessments submitted yet.</p> : <HBars rows={[{ label: 'Passed', count: a.assessments.passed }, { label: 'Not passed', count: a.assessments.submitted - a.assessments.passed }]} />}
        </section>
      </div>
      <p className="muted" style={{ fontSize: 13 }}>Counts only, no personal details. Figures reload by themselves while this page is open and visible.</p>
    </>
  );
}

type Row = { id: string; name: string; email: string; createdAt: string; lastActive: string | null; courses: number; progress: number; chapters: number; xp: number; status: string };

export function UsersPanel() {
  const [f, setF] = useState({ q: '', status: '', from: '', to: '', sort: 'registered', dir: 'desc', page: 1 });
  const [q, setQ] = useState('');
  const [res, setRes] = useState<{ rows: Row[]; total: number; page: number; pages: number } | null>(null);
  const [err, setErr] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => { const t = setTimeout(() => setF((x) => ({ ...x, q, page: 1 })), 300); return () => clearTimeout(t); }, [q]);
  useEffect(() => {
    let live = true;
    get(`/api/manage/learn/users?${new URLSearchParams({ ...f, page: String(f.page) })}`).then((r) => { if (!live) return; if (r.ok) { setRes(r); setErr(''); } else setErr(r.error || 'Could not load.'); });
    return () => { live = false; };
  }, [f]);
  const sortBy = (k: string) => setF((x) => ({ ...x, sort: k, dir: x.sort === k && x.dir === 'desc' ? 'asc' : 'desc', page: 1 }));
  const th = (k: string, label: string) => <th aria-sort={f.sort === k ? (f.dir === 'asc' ? 'ascending' : 'descending') : undefined}><button className="sortbtn" onClick={() => sortBy(k)}>{label}{f.sort === k ? (f.dir === 'asc' ? ' ↑' : ' ↓') : ''}</button></th>;
  if (open) return <UserDetail id={open} back={() => setOpen(null)} />;
  return (
    <>
      <div className="user-filters">
        <label>Search<input type="search" placeholder="Name or email" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <label>Status
          <Select value={f.status} onChange={(e) => setF({ ...f, status: e.target.value, page: 1 })}>
            <option value="">All</option><option value="active">Active</option><option value="inactive">Inactive</option><option value="suspended">Suspended</option>
          </Select>
        </label>
        <label>Registered from<input type="date" value={f.from} onChange={(e) => setF({ ...f, from: e.target.value, page: 1 })} /></label>
        <label>to<input type="date" value={f.to} onChange={(e) => setF({ ...f, to: e.target.value, page: 1 })} /></label>
      </div>
      {err && <p className="msg-error">{err}</p>}
      {!res ? <p className="muted">Loading…</p> : res.rows.length === 0 ? <p className="muted">{res.total === 0 && !f.q && !f.status && !f.from && !f.to ? 'No registered users yet.' : 'No users match these filters.'}</p> : (
        <div className="table-scroll">
          <table className="an-table users-table">
            <thead><tr>{th('name', 'Name')}<th>Email</th>{th('registered', 'Registered')}{th('active', 'Last active')}<th>Courses</th>{th('progress', 'Progress')}<th>Chapters</th>{th('xp', 'XP')}<th>Status</th></tr></thead>
            <tbody>
              {res.rows.map((u) => (
                <tr key={u.id}>
                  <td><button className="linkbtn" onClick={() => setOpen(u.id)}>{u.name || 'Unnamed'}</button></td><td>{u.email}</td><td>{date(u.createdAt)}</td><td>{ago(u.lastActive)}</td>
                  <td>{u.courses}</td><td><span className="mini-track" aria-hidden="true"><span style={{ width: `${u.progress}%` }} /></span> {u.progress}%</td><td>{u.chapters}</td><td>{n(u.xp)}</td>
                  <td><span className={`pill-status ${u.status === 'active' ? 'published' : ''}`}>{u.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {res && res.total > 0 && (
        <div className="pager">
          <span className="muted">{n(res.total)} user{res.total === 1 ? '' : 's'} · page {res.page} of {res.pages}</span>
          <span><button className="btn btn-sm" disabled={res.page <= 1} onClick={() => setF({ ...f, page: res.page - 1 })}>Previous</button> <button className="btn btn-sm" disabled={res.page >= res.pages} onClick={() => setF({ ...f, page: res.page + 1 })}>Next</button></span>
        </div>
      )}
    </>
  );
}

function UserDetail({ id, back }: { id: string; back: () => void }) {
  const [d, setD] = useState<any>(null);
  const [err, setErr] = useState('');
  const load = useCallback(() => { get(`/api/manage/learn/users/${encodeURIComponent(id)}`).then((r) => (r.ok ? setD(r) : setErr(r.error || 'Could not load.'))); }, [id]);
  useEffect(load, [load]);
  const [busy, setBusy] = useState(false);
  async function setSuspended(suspended: boolean) {
    const name = d?.account.name || 'this user';
    if (suspended && !window.confirm(`Suspend ${name}? They will be signed out and cannot sign in until restored. Their progress is kept.`)) return;
    setBusy(true); setErr('');
    const r = await fetch(`/api/manage/learn/users/${encodeURIComponent(id)}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ suspended }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setErr(j.error || 'Could not update the account.');
    load();
  }
  const List = ({ rows, empty }: { rows: { title: string; at: string }[]; empty: string }) => rows.length === 0 ? <p className="muted">{empty}</p> : <ul className="audit">{rows.slice(0, 50).map((r, i) => <li key={i}><time dateTime={r.at}>{date(r.at)}</time> {r.title}</li>)}{rows.length > 50 && <li className="muted">and {rows.length - 50} more</li>}</ul>;
  return (
    <>
      <button className="btn btn-sm" onClick={back}>← All users</button>
      {err && <p className="msg-error">{err}</p>}
      {!d ? !err && <p className="muted">Loading…</p> : (
        <>
          <h3 style={{ marginTop: 16 }}>{d.account.name || 'Unnamed'} <span className={`pill-status ${d.account.status === 'active' ? 'published' : ''}`}>{d.account.status}</span></h3>
          <p className="muted" style={{ marginTop: 0 }}>{d.account.email} · registered {date(d.account.createdAt)} · last active {ago(d.lastActive)}</p>
          <p style={{ margin: '0 0 12px' }}>
            {d.account.status === 'suspended'
              ? <button className="btn btn-sm" disabled={busy} onClick={() => setSuspended(false)}>Restore access</button>
              : <button className="btn btn-sm" disabled={busy} onClick={() => setSuspended(true)}>Suspend account</button>}
            <span className="muted" style={{ marginLeft: 10, fontSize: 13 }}>{d.account.status === 'suspended' ? 'This learner cannot sign in. Their progress is kept.' : 'Signs the learner out and blocks sign-in until restored. Progress is kept.'}</span>
          </p>
          <div className="an-tiles">
            <Tile v={d.xp} label={`XP · level ${d.level}`} /><Tile v={d.streak.current} label={`Day streak (best ${d.streak.best})`} /><Tile v={d.lessons.length} label="Lessons completed" /><Tile v={d.chapters.length} label="Chapters completed" />
          </div>
          <div className="an-grid">
            <section><h3>Courses accessed</h3>{d.courses.length === 0 ? <p className="muted">None yet.</p> : <ul className="audit">{d.courses.map((c: any, i: number) => <li key={i}>{c.title}: {c.done}/{c.total} lessons{c.completed ? ' · complete' : ''}</li>)}</ul>}</section>
            <section><h3>Achievements</h3>{d.achievements.length === 0 ? <p className="muted">None yet.</p> : <ul className="audit">{d.achievements.map((a: any, i: number) => <li key={i}>{a.title}{a.at ? ` · ${date(a.at)}` : ''}</li>)}</ul>}</section>
            <section><h3>Assessment history</h3>{d.assessments.length === 0 ? <p className="muted">No attempts yet.</p> : <ul className="audit">{d.assessments.map((a: any, i: number) => <li key={i}><time>{date(a.at)}</time> {a.chapter}, attempt {a.number}: {a.pct}% {a.passed ? '(passed)' : '(not passed)'}</li>)}</ul>}</section>
            <section><h3>Coding exercises</h3><List rows={d.exercises} empty="None yet." /></section>
            <section><h3>Completed lessons</h3><List rows={d.lessons} empty="None yet." /></section>
            <section><h3>Completed chapters</h3><List rows={d.chapters} empty="None yet." /></section>
          </div>
        </>
      )}
    </>
  );
}

export function TrafficPanel() {
  const L = useLive<any>('/api/manage/learn/traffic');
  const t = L.data;
  if (L.err && !t) return <p className="msg-error">{L.err}</p>;
  if (!t) return <p className="muted">Loading…</p>;
  const empty = t.totals.pageViews === 0;
  return (
    <>
      <LiveBadge at={L.at} paused={L.paused} setPaused={L.setPaused} err={L.err} />
      <p className="muted" style={{ marginTop: 0 }}>Live, anonymous counts{t.since ? ` since ${t.since}` : ''}. This is real data from this site, not a demonstration. Last 30 days unless stated.</p>
      <div className="an-tiles">
        <Tile v={t.totals.uniqueVisitors} label="Unique visitors" hint="Unique visitors per day, added up" /><Tile v={t.totals.pageViews} label="Page views" />
        <Tile v={t.totals.registered} label="Registered users" /><Tile v={t.totals.guests} label="Guest learners" />
        <Tile v={t.totals.anonymous} label="Not yet entered" hint="Visitors on the entry screen who had not chosen an option" /><Tile v={t.totals.returning} label="Returning visitors" />
      </div>
      {empty && <p className="muted">No visits recorded yet. Counts appear as people use the site. Visitors who send Do Not Track or Global Privacy Control are not counted.</p>}
      <div className="an-grid">
        <section><h3>Daily visitors</h3><TimeChart label="Visitors per day" rows={t.daily.map((d: any) => ({ key: d.day, value: d.visitors, tip: `${d.day}: ${d.visitors} visitors, ${d.views} views` }))} /></section>
        <section><h3>Daily page views</h3><TimeChart kind="bars" label="Page views per day" rows={t.daily.map((d: any) => ({ key: d.day, value: d.views, tip: `${d.day}: ${d.views} views` }))} /></section>
        <section><h3>Weekly and monthly</h3>
          <table className="an-table"><thead><tr><th>Period</th><th>Visitors</th><th>Views</th></tr></thead><tbody>
            {t.weekly.slice(-4).map((w: any) => <tr key={w.from}><td>Week of {w.from}</td><td>{n(w.visitors)}</td><td>{n(w.views)}</td></tr>)}
            {t.monthly.map((m: any) => <tr key={m.month}><td>{m.month}</td><td>{n(m.visitors)}</td><td>{n(m.views)}</td></tr>)}
          </tbody></table>
          <p className="muted" style={{ fontSize: 13 }}>Weekly and monthly add up each day&apos;s unique visitors, so one person visiting on three days counts three times. This is deliberate: visitors are never tracked across days.</p>
        </section>
        <section><h3>Most visited pages</h3><HBars rows={t.pages} /></section>
        <section><h3>Countries</h3><HBars rows={t.countries} empty="Country comes from the hosting platform and appears once the site is live." /></section>
        <section><h3>Approximate cities</h3><HBars rows={t.cities} empty="Not available yet." /></section>
        <section><h3>Traffic sources</h3><HBars rows={t.sources} /></section>
        <section><h3>Browsers</h3><HBars rows={t.browsers} /></section>
        <section><h3>Operating systems</h3><HBars rows={t.systems} /></section>
        <section><h3>Devices</h3><HBars rows={t.devices} /></section>
      </div>
      <h3>Privacy</h3>
      <p className="muted">IP addresses are never stored, so there is no IP list to view or export. Each visit is counted once per day from a salted hash that is kept for two days and cannot be linked across days. Location is approximate and comes from the hosting platform&apos;s own headers, never from the browser; a country or city is not an address and an IP address does not identify a person.</p>
    </>
  );
}
