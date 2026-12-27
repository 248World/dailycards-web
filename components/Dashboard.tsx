'use client';
import { useT } from './I18n';
import { useAuthModal } from './AuthModal';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Course, Technology } from '@/lib/learn/types';
import { api, useAccount } from '@/lib/client-account';
import ProgressBar from './ui/ProgressBar';
import StatsPanel from './StatsPanel';
import TypedHeadline from './TypedHeadline';
import SiteFooter from './SiteFooter';
import Select from './Select';
import { streakFromRead, useProgress } from '@/lib/progress';

const KEY = 'dailycards:techs:v1';

export default function Dashboard({ technologies, courses, categories, latest }: {
  technologies: Technology[]; courses: Course[]; categories: Record<string, string>; latest: { id: string; title: string } | null;
}) {
  const { account, loaded } = useAccount();
  const { t } = useT();
  const { openAuth } = useAuthModal();
  const [q, setQ] = useState('');
  const results = useRef<HTMLElement>(null);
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

  const techName = (id: string) => technologies.find((t) => t.id === id)?.name ?? id;
  const query = q.trim().toLowerCase();
  const shown = useMemo(
    () => courses.filter((c) => (picked.length === 0 || picked.includes(c.techId)) && (cat === 'all' || c.category === cat)
      && (!query || `${c.title} ${c.description} ${techName(c.techId)}`.toLowerCase().includes(query))),
    [courses, picked, cat, query], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const usedCats = Array.from(new Set(courses.map((c) => c.category)));
  const pickedWithout = picked.filter((id) => !courses.some((c) => c.techId === id));
  const countIn = (c: string) => courses.filter((x) => x.category === c).length;
  const toResults = () => requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  const LEVELS = [['beginner', 'Beginner', 'Start here'], ['intermediate', 'Intermediate', 'Build on the basics'], ['advanced', 'Advanced', 'Go deeper']] as const;
  const Card = ({ c }: { c: Course }) => (
    <Link key={c.id} href={`/learn/${c.id}`} className="course-card" onClick={(e) => { if (loaded && !account && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); openAuth({ next: `/learn/${c.id}`, reason: c.title }); } }}>
      <span className="badge">{techName(c.techId)}</span>
      <h3>{c.title}</h3>
      <p>{c.description}</p>
      <span className="meta">{t(c.difficulty[0].toUpperCase() + c.difficulty.slice(1))} &middot; {t('about {m} min', { m: c.minutes })}</span>
    </Link>
  );

  return (
    <>
    <div className="wrap">
      <section className="hero home-hero">
        <TypedHeadline />
        <p>{account && !account.guest ? t('Welcome back, {name}. ', { name: account.name }) : ''}{t('Pick what you want to learn, then work through short lessons at your own pace.')}</p>
        <form className="home-search" role="search" onSubmit={(e) => { e.preventDefault(); toResults(); }}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Search courses or topics')} aria-label={t('Search courses')} maxLength={80} />
          <button className="btn btn-primary">{t('Search')}</button>
        </form>
        <ul className="promise">
          <li className="promise-lead"><b>{t('Free for everyone')}</b><span>{t('No payment, no paywall. Every published course is open.')}</span></li>
          <li><b>{t('At your own pace')}</b><span>{t('Short lessons you can pause and pick up again on any device.')}</span></li>
          <li><b>{t('Practise for real')}</b><span>{t('Write code in the Code Lab and test yourself with assessments.')}</span></li>
        </ul>
      </section>

      {account && going.length > 0 && <StatsPanel />}

      {going.length > 0 && (
        <section aria-labelledby="cont-h">
          <h2 id="cont-h" className="section-h">{t('Continue learning')}</h2>
          <div className="course-grid">
            {going.map((g) => (
              <Link key={g.courseId} href={g.nextLessonId ? `/learn/${g.courseId}/${g.nextLessonId}` : `/learn/${g.courseId}`} className="course-card">
                <h3>{g.title}</h3>
                <ProgressBar value={g.done} max={g.total} label={`${g.title} ${t('progress')}`} />
                <span className="meta">{t('{a} of {b} lessons', { a: g.done, b: g.total })}{g.completed ? t(' · Complete') : ''}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="courses-h" ref={results} style={{ scrollMarginTop: 80 }}>
        <h2 id="courses-h" className="section-h">{query ? t('Results for “{q}”', { q: q.trim() }) : t('Courses')}</h2>
        <div className="filter-bar">
          {usedCats.length > 1 && (
            <div className="fb-field">
              <span className="fb-label" id="cats-h">{t('Browse by category')}</span>
              <div className="cat-select">
                <Select value={cat} onChange={(e) => setCat(e.target.value)} aria-label={t('Browse by category')}>
                  <option value="all">{`${t('All categories')} (${courses.length})`}</option>
                  {usedCats.map((c) => <option key={c} value={c}>{`${t(categories[c] ?? c)} (${countIn(c)})`}</option>)}
                </Select>
              </div>
            </div>
          )}
          <div className="fb-field">
            <span className="fb-label" id="pick-h">{t('What do you want to learn?')}</span>
            <div className="filters" role="group" aria-labelledby="pick-h">
              {technologies.map((x) => (
                <button key={x.id} className="chipbtn" aria-pressed={picked.includes(x.id)} onClick={() => toggle(x.id)}>{x.name}</button>
              ))}
            </div>
          </div>
        </div>
        {shown.length === 0 ? (
          <p className="empty">{query ? t('No courses match your search.') : t('No courses yet for this selection. More are on the way.')} {query && <button className="linkbtn" onClick={() => setQ('')}>{t('Clear search')}</button>}</p>
        ) : query ? (
          <div className="course-grid">{shown.map((c) => <Card key={c.id} c={c} />)}</div>
        ) : (
          LEVELS.map(([lv, name, tag]) => {
            const row = shown.filter((c) => c.difficulty === lv);
            return row.length === 0 ? null : (
              <div key={lv} className="level-row">
                <div className="level-head"><h3>{t(name)}</h3><span className="muted">{t(tag)}</span></div>
                <div className="course-row">{row.map((c) => <Card key={c.id} c={c} />)}</div>
              </div>
            );
          })
        )}
        {pickedWithout.length > 0 && shown.length > 0 && (
          <p className="muted">{t('No course yet for {list}. Coming soon.', { list: pickedWithout.map(techName).join(', ') })}</p>
        )}
      </section>

      {latest && (
        <section className="today" aria-labelledby="today-h">
          <div>
            <h2 id="today-h" className="section-h" style={{ margin: 0 }}>{t('Today’s card')}</h2>
            <p className="muted" style={{ margin: '4px 0 0' }}>{latest.title}{pr.ready && streak.current > 0 ? ` \u00b7 ${t('{n} day streak', { n: streak.current })}` : ''}</p>
          </div>
          <Link className="btn btn-primary" href="/cards">{t('Read today’s card')}</Link>
        </section>
      )}
    </div>
    <SiteFooter />
    </>
  );
}
