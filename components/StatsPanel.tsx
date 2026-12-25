'use client';
import { useEffect, useState } from 'react';
import ProgressBar from './ui/ProgressBar';
import CountUp from './CountUp';

type Stats = {
  xp: number; level: number; into: number; span: number; to: number;
  streak: { current: number; best: number; activeToday: boolean; activeDays: number };
  achievements: { id: string; title: string; description: string; earned: boolean; at: string | null }[];
};

/** XP, level, streak and achievements, as calculated by the server. The browser only displays them. */
export default function StatsPanel({ full = false }: { full?: boolean }) {
  const [s, setS] = useState<Stats | null>(null);
  const [grow, setGrow] = useState(false);
  useEffect(() => { if (s) { const t = setTimeout(() => setGrow(true), 120); return () => clearTimeout(t); } }, [s]);
  useEffect(() => { fetch('/api/learn/stats', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then(setS).catch(() => {}); }, []);
  if (!s) return null;
  const earned = s.achievements.filter((a) => a.earned).length;
  return (
    <section className="stats-panel" aria-label="Your learning stats">
      <div className="stat-tiles">
        <div className="stat-tile"><span className="stat-n">Level <CountUp to={s.level} ms={500} /></span><span className="stat-l"><CountUp to={s.xp} /> XP</span>
          <ProgressBar value={grow ? s.into : 0} max={s.span} label={`Progress to level ${s.level + 1}`} />
          <span className="stat-l">{s.to - s.xp} XP to level {s.level + 1}</span></div>
        <div className="stat-tile"><span className="stat-n"><CountUp to={s.streak.current} ms={600} /> {s.streak.current === 1 ? 'day' : 'days'}</span><span className="stat-l">Current streak{s.streak.activeToday ? ' · done today' : s.streak.current > 0 ? ' · learn today to keep it' : ''}</span>
          <span className="stat-l">Best: {s.streak.best}</span></div>
        <div className="stat-tile ach"><span className="stat-n"><CountUp to={earned} ms={600} /> / {s.achievements.length}</span><span className="stat-l">Achievements</span></div>
      </div>
      {full && (
        <ul className="badges">
          {s.achievements.map((a, i) => (
            <li key={a.id} className={a.earned ? 'badge earned' : 'badge'} style={{ animationDelay: `${0.25 + i * 0.05}s` }}>
              <strong>{a.earned ? '✓ ' : ''}{a.title}</strong>
              <span>{a.description}</span>
              {a.earned && a.at && <small>{new Date(a.at).toLocaleDateString()}</small>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
