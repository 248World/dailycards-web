'use client';
import Select from '@/components/Select';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Course, Technology } from '@/lib/learn/types';
import { api, useAccount } from '@/lib/client-account';
import ProgressBar from './ui/ProgressBar';
import StatsPanel from './StatsPanel';
import TypedHeadline from './TypedHeadline';
import SiteFooter from './SiteFooter';
import { streakFromRead, useProgress } from '@/lib/progress';

const KEY = 'dailycards:techs:v1';

export default function Dashboard({ technologies, courses, categories, latest }: {
  technologies: Technology[]; courses: Course[]; categories: Record<string, string>; latest: { id: string; title: string } | null;
}) {
  const { account, loaded } = useAccount();
  const pr = useProgress();
  const streak = streakFromRead(pr.read);
  const [picked, setPicked] = useState<string[]>([]);
  const [cat, setCat] = useState('all');
  const [going, setGoing] = useState<{ courseId: string; title: string; done: number; total: number; completed: boolean; nextLessonId: string | null }[]>([]);

  // Progress is read from the server, for the signed-in learner only.
  useEffect(() => {
    if (!loaded || !account) return;
    fetch('/api/learn/progress', { cache: 'no-store' }).then((r) => r.json()).then((d) => setGoing(d.courses ?? [])).catch(() => {});
  }, [loaded, account]);

  // Start from the saved account selection, falling back to this device.
  useEffect(() => {
    if (!loaded) return;
    if (account?.techs?.length) { setPicked(account.techs); return; }
    try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(v)) setPicked(v.filter((x) => technologies.some((t) => t.id === x))); } catch {}
  }, [loaded, account, technologies]);

  function toggle(id: string) {
    const next = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id];
    setPicked(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    if (account) api('/api/learner/profile', 'PATCH', { techs: next });
  }

  const shown = useMemo(
    () => courses.filter((c) => (picked.length === 0 || picked.includes(c.techId)) && (cat === 'all' || c.category === cat)),
    [courses, picked, cat],
  );
  const techName = (id: string) => technologies.find((t) => t.id === id)?.name ?? id;
  const usedCats = Array.from(new Set(courses.map((c) => c.category)));
  const pickedWithout = picked.filter((id) => !courses.some((c) => c.techId === id));

  return (
    <>
    <div className="wrap">
      <section className="hero">
        <TypedHeadline />
        <p>{account && !account.guest ? `Welcome back, ${account.name}. ` : ''}Pick what you want to learn, then work through short lessons at your own pace.</p>
      </section>

      {account && going.length > 0 && <StatsPanel />}

      {going.length > 0 && (
        <section aria-labelledby="cont-h">
          <h2 id="cont-h" className="section-h">Continue learning</h2>
          <div className="course-grid">
            {going.map((g) => (
              <Link key={g.courseId} href={g.nextLessonId ? `/learn/${g.courseId}/${g.nextLessonId}` : `/learn/${g.courseId}`} className="course-card">
                <h3>{g.title}</h3>
                <ProgressBar value={g.done} max={g.total} label={`${g.title} progress`} />
                <span className="meta">{g.done} of {g.total} lessons{g.completed ? ' · Complete' : ''}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="pick-h">
        <h2 id="pick-h" className="section-h">What do you want to learn?</h2>
        <div className="filters" role="group" aria-label="Technologies">
          {technologies.map((t) => (
            <button key={t.id} className="chipbtn" aria-pressed={picked.includes(t.id)} onClick={() => toggle(t.id)}>{t.name}</button>
          ))}
        </div>
      </section>

      <section aria-labelledby="courses-h">
        <div className="section-row">
          <h2 id="courses-h" className="section-h">Courses</h2>
          {usedCats.length > 1 && (
            <label className="select-label">Category
              <Select value={cat} onChange={(e) => setCat(e.target.value)}>
                <option value="all">All categories</option>
                {usedCats.map((c) => <option key={c} value={c}>{categories[c] ?? c}</option>)}
              </Select>
            </label>
          )}
        </div>
        {shown.length === 0 ? (
          <p className="empty">No courses yet for this selection. More are on the way.</p>
        ) : (
          <div className="course-grid">
            {shown.map((c) => (
              <Link key={c.id} href={`/learn/${c.id}`} className="course-card">
                <span className="badge">{techName(c.techId)}</span>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <span className="meta">{c.difficulty[0].toUpperCase() + c.difficulty.slice(1)} &middot; about {c.minutes} min</span>
              </Link>
            ))}
          </div>
        )}
        {pickedWithout.length > 0 && shown.length > 0 && (
          <p className="muted">No course yet for {pickedWithout.map(techName).join(', ')}. Coming soon.</p>
        )}
      </section>

      {latest && (
        <section className="today" aria-labelledby="today-h">
          <div>
            <h2 id="today-h" className="section-h" style={{ margin: 0 }}>Today&rsquo;s card</h2>
            <p className="muted" style={{ margin: '4px 0 0' }}>{latest.title}{pr.ready && streak.current > 0 ? ` \u00b7 ${streak.current} day streak` : ''}</p>
          </div>
          <Link className="btn btn-primary" href="/cards">Read today&rsquo;s card</Link>
        </section>
      )}
    </div>
    <SiteFooter />
    </>
  );
}
