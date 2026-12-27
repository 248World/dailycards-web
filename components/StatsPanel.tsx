'use client';
import { useEffect, useState } from 'react';
import ProgressBar from './ui/ProgressBar';

type Stats = {
  xp: number; level: number; into: number; span: number; to: number;
  streak: { current: number; best: number; activeToday: boolean; activeDays: number };
  achievements: { id: string; title: string; description: string; earned: boolean; at: string | null }[];
};

/** XP, level, streak and achievements, as calculated by the server. The browser only displays them. */
export default function StatsPanel({ full = false }: { full?: boolean }) {
  const [s, setS] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { fetch('/api/learn/stats', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((d) => { if (d) setS(d); else setFailed(true); }).catch(() => setFailed(true)); }, []);
  if (failed) return null;
  const earned = s ? s.achievements.filter((a) => a.earned).length : 0;
  const st = s?.streak;
  return (
    <section className="stats-panel" aria-label="Your learning stats" aria-busy={!s}>
      {!s ? (
        <div className="stat-grid" aria-hidden="true"><div className="skeleton" /><div className="skeleton" /><div className="skeleton" /><div className="skeleton" /></div>
      ) : (
        <>
          <dl className="stat-grid">
            <div className="stat-tile"><dt>Level</dt><dd className="stat-n">{s.level}</dd>
              <ProgressBar value={s.into} max={s.span} label={`Progress to level ${s.level + 1}`} />
              <span className="stat-s">{s.to - s.xp} XP to level {s.level + 1}</span></div>
            <div className="stat-tile"><dt>Experience</dt><dd className="stat-n">{s.xp} XP</dd><span className="stat-s">Total earned</span></div>
            <div className="stat-tile"><dt>Current streak</dt><dd className="stat-n">{st!.current} {st!.current === 1 ? 'day' : 'days'}</dd>
              <span className="stat-s">Best: {st!.best}{st!.activeToday ? ' · done today' : st!.current > 0 ? ' · learn today to keep it' : ''}</span></div>
            <div className="stat-tile"><dt>Achievements</dt><dd className="stat-n">{earned} of {s.achievements.length}</dd><span className="stat-s">Earned so far</span></div>
          </dl>
          {full && (
            <ul className="badges">
              {s.achievements.map((a) => (
                <li key={a.id} className={a.earned ? 'badge earned' : 'badge'}>
                  <strong>{a.title}{a.earned ? ' (earned)' : ''}</strong>
                  <span>{a.description}</span>
                  {a.earned && a.at && <small>{new Date(a.at).toLocaleDateString()}</small>}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
