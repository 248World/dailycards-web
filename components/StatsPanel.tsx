'use client';
import { useEffect, useState } from 'react';
import ProgressBar from './ui/ProgressBar';
import { useT } from './I18n';

type Stats = {
  xp: number; level: number; into: number; span: number; to: number;
  streak: { current: number; best: number; activeToday: boolean; activeDays: number };
  achievements: { id: string; title: string; description: string; earned: boolean; at: string | null }[];
};

/** XP, level, streak and achievements, as calculated by the server. The browser only displays them. */
export default function StatsPanel({ full = false }: { full?: boolean }) {
  const { t, lang } = useT();
  const [s, setS] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { fetch('/api/learn/stats', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((d) => { if (d) setS(d); else setFailed(true); }).catch(() => setFailed(true)); }, []);
  if (failed) return null;
  const earned = s ? s.achievements.filter((a) => a.earned).length : 0;
  const st = s?.streak;
  return (
    <section className="stats-panel" aria-label={t('Your learning stats')} aria-busy={!s}>
      {!s ? (
        <div className="stat-grid" aria-hidden="true"><div className="skeleton" /><div className="skeleton" /><div className="skeleton" /><div className="skeleton" /></div>
      ) : (
        <>
          <dl className="stat-grid">
            <div className="stat-tile"><dt>{t('Level')}</dt><dd className="stat-n">{s.level}</dd>
              <ProgressBar value={s.into} max={s.span} label={t('Progress to level {n}', { n: s.level + 1 })} />
              <span className="stat-s">{t('{xp} XP to level {n}', { xp: s.to - s.xp, n: s.level + 1 })}</span></div>
            <div className="stat-tile"><dt>{t('Experience')}</dt><dd className="stat-n">{s.xp} XP</dd><span className="stat-s">{t('Total earned')}</span></div>
            <div className="stat-tile"><dt>{t('Current streak')}</dt><dd className="stat-n">{st!.current} {st!.current === 1 ? t('day') : t('days')}</dd>
              <span className="stat-s">{t('Best: {n}', { n: st!.best })}{st!.activeToday ? ' · ' + t('done today') : st!.current > 0 ? ' · ' + t('learn today to keep it') : ''}</span></div>
            <div className="stat-tile"><dt>{t('Achievements')}</dt><dd className="stat-n">{t('{a} of {b}', { a: earned, b: s.achievements.length })}</dd><span className="stat-s">{t('Earned so far')}</span></div>
          </dl>
          {full && (
            <ul className="badges">
              {s.achievements.map((a) => (
                <li key={a.id} className={a.earned ? 'badge earned' : 'badge'}>
                  <strong>{t(a.title)}{a.earned ? ' ' + t('(earned)') : ''}</strong>
                  <span>{t(a.description)}</span>
                  {a.earned && a.at && <small>{new Date(a.at).toLocaleDateString(lang === 'fr' ? 'fr-FR' : undefined)}</small>}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
