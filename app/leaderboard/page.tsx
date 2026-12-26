'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import GlideGroup from '@/components/GlideGroup';

type Entry = { rank: number; name: string; xp: number; level: number };
type Data = { entries: Entry[]; total: number; me: { rank: number; xp: number; of: number } | null };

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<'week' | 'all'>('week');
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true; setData(null); setFailed(false);
    fetch(`/api/learn/leaderboard?period=${period}`, { cache: 'no-store' }).then((r) => r.json()).then((d) => live && setData(d)).catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [period]);

  return (
    <>
      <SiteHeader />
      <div className="wrap">
        <main className="board-page">
          <h1>Leaderboard</h1>
          <p className="muted">Learners who chose to appear, ranked by XP. XP comes from lessons, exercises and assessments you finish, so it can&apos;t be edited.</p>
          <GlideGroup className="tabs2 seg" role="group" aria-label="Period">
            <button className="chipbtn" aria-pressed={period === 'week'} onClick={() => setPeriod('week')}>This week</button>
            <button className="chipbtn" aria-pressed={period === 'all'} onClick={() => setPeriod('all')}>All time</button>
          </GlideGroup>
          {data?.me && <p className="note-review">You are <b>#{data.me.rank}</b> of {data.me.of} with {data.me.xp} XP.</p>}
          {failed && <p className="msg-error" role="alert">Could not load the leaderboard. Try again in a moment.</p>}
          {!data && !failed && <div className="skeleton sk-row" aria-busy="true" />}
          {data && data.entries.length === 0 && <p className="muted">Nobody here yet for this period. Opt in from your <Link href="/profile">profile</Link> and finish a lesson to be first.</p>}
          {data && data.entries.length > 0 && (
            <ol className="lb">
              {data.entries.map((e, i) => (
                <li key={i} className={e.rank <= 3 ? 'top' : ''}>
                  <span className="lb-rank">{e.rank}</span>
                  <span className="lb-name">{e.name}</span>
                  <span className="lb-lvl">Level {e.level}</span>
                  <span className="lb-xp">{e.xp.toLocaleString()} XP</span>
                </li>
              ))}
            </ol>
          )}
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
