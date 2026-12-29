'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/** Polls an admin endpoint so the numbers stay current without reloading. Pauses while the tab is hidden or when the admin pauses it. */
export function useLive<T = any>(url: string, ms = 15_000) {
  const [data, setData] = useState<T | null>(null);
  const [err, setErr] = useState('');
  const [at, setAt] = useState<Date | null>(null);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);
  const load = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      const r = await fetch(url, { cache: 'no-store' });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { setData(j as T); setErr(''); setAt(new Date()); } else setErr(j.error || 'Could not load.');
    } catch { setErr('Could not reach the server. Retrying…'); }
    busy.current = false;
  }, [url]);
  useEffect(() => {
    load();
    if (paused) return;
    const tick = () => { if (document.visibilityState === 'visible') load(); };
    const id = setInterval(tick, ms);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', tick); };
  }, [load, ms, paused]);
  return { data, err, at, paused, setPaused, reload: load };
}

/** "Live" status for a panel: shows it is updating, when it last did, and lets the admin pause it. */
export function LiveBadge({ at, paused, setPaused, err, ms = 15 }: { at: Date | null; paused: boolean; setPaused: (b: boolean) => void; err?: string; ms?: number }) {
  return (
    <p className="live-badge" role="status">
      <span className={`live-dot${paused ? ' off' : ''}${err ? ' bad' : ''}`} aria-hidden="true" />
      <b>{paused ? 'Paused' : err ? 'Reconnecting' : 'Live'}</b>
      <span className="muted">{at ? ` · updated ${at.toLocaleTimeString()}` : ' · loading'}{!paused && !err ? ` · refreshes every ${ms} seconds` : ''}</span>
      <button type="button" className="linkbtn" onClick={() => setPaused(!paused)}>{paused ? 'Resume' : 'Pause'}</button>
      {err && <span className="msg-error" style={{ marginLeft: 8 }}>{err}</span>}
    </p>
  );
}

const W = 380, H = 220, ML = 34, MR = 10, MT = 14, MB = 26;

/** A rounded axis maximum and evenly spaced whole-number ticks (these charts only count things). */
function scale(max: number) {
  const top = Math.max(4, max);
  const raw = top / 4, mag = 10 ** Math.floor(Math.log10(raw)), f = raw / mag;
  const unit = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * mag;
  const niceMax = Math.ceil(top / unit) * unit;
  return { max: niceMax, ticks: Array.from({ length: niceMax / unit + 1 }, (_, i) => i * unit) };
}

export type Point = { key: string; value: number; tip?: string };

/** Line-and-area or bar chart with axes, grid, hover/keyboard readout and a text alternative. No libraries. */
export function TimeChart({ rows, label, kind = 'area', unit = '' }: { rows: Point[]; label: string; kind?: 'area' | 'bars'; unit?: string }) {
  const [hot, setHot] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const { max, ticks } = scale(Math.max(0, ...rows.map((r) => r.value)));
  const iw = W - ML - MR, ih = H - MT - MB;
  const n = rows.length;
  const x = (i: number) => ML + (kind === 'bars' ? (i + 0.5) * (iw / n) : n === 1 ? iw / 2 : (i * iw) / (n - 1));
  const y = (v: number) => MT + ih - (v / max) * ih;
  const line = rows.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(r.value).toFixed(1)}`).join(' ');
  const area = n ? `${line} L${x(n - 1).toFixed(1)} ${y(0)} L${x(0).toFixed(1)} ${y(0)} Z` : '';
  const every = Math.max(1, Math.ceil(n / 5));
  const showX = (i: number) => i === n - 1 || (i % every === 0 && n - 1 - i >= every * 0.6);
  const bw = Math.max(3, Math.min(24, (iw / Math.max(1, n)) * 0.62));
  const total = rows.reduce((s, r) => s + r.value, 0);
  const last = rows[n - 1];
  const pick = (clientX: number) => {
    const r = box.current?.getBoundingClientRect(); if (!r || !n) return;
    const px = ((clientX - r.left) / r.width) * W;
    const i = kind === 'bars' ? Math.floor(((px - ML) / iw) * n) : Math.round(((px - ML) / iw) * (n - 1));
    setHot(Math.min(n - 1, Math.max(0, i)));
  };
  const active = hot === null ? null : rows[hot];
  return (
    <div className="tchart">
      <div
        ref={box} className="tchart-box" tabIndex={0} role="img" aria-label={`${label}. ${n ? `Total ${total}${unit}. Latest ${last.key}: ${last.value}${unit}. Use the arrow keys to read each day.` : 'No data.'}`}
        onPointerMove={(e) => pick(e.clientX)} onPointerLeave={() => setHot(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); setHot((h) => Math.min(n - 1, (h ?? -1) + 1)); } else if (e.key === 'ArrowLeft') { e.preventDefault(); setHot((h) => Math.max(0, (h ?? n) - 1)); } else if (e.key === 'Escape') setHot(null); }}
        onBlur={() => setHot(null)}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="tchart-svg" aria-hidden="true">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={ML} x2={W - MR} y1={y(t)} y2={y(t)} className={t === 0 ? 'tc-base' : 'tc-grid'} />
              <text x={ML - 8} y={y(t) + 4} className="tc-ytick" textAnchor="end">{t >= 1000 ? `${t / 1000}k` : t}</text>
            </g>
          ))}
          {kind === 'area' && n > 0 && (<><path d={area} className="tc-area" /><path d={line} className="tc-line" /></>)}
          {kind === 'bars' && rows.map((r, i) => <rect key={r.key} x={x(i) - bw / 2} y={y(r.value)} width={bw} height={Math.max(r.value ? 2 : 0, y(0) - y(r.value))} rx={2} className={`tc-bar${hot === i ? ' on' : ''}`} />)}
          {kind === 'area' && n <= 40 && rows.map((r, i) => <circle key={r.key} cx={x(i)} cy={y(r.value)} r={hot === i ? 5 : i === n - 1 ? 4 : 2.5} className={i === n - 1 ? 'tc-dot now' : 'tc-dot'} />)}
          {hot !== null && <line x1={x(hot)} x2={x(hot)} y1={MT} y2={y(0)} className="tc-cursor" />}
          {rows.map((r, i) => showX(i) && <text key={r.key} x={x(i)} y={H - 8} className="tc-xtick" textAnchor="middle">{r.key.slice(5).replace('-', '/')}</text>)}
        </svg>
        {active && hot !== null && (
          <div className="tc-tip" style={{ left: `${Math.min(86, Math.max(14, (x(hot) / W) * 100))}%` }} role="status">
            <b>{active.value.toLocaleString()}{unit}</b><span>{active.tip ?? active.key}</span>
          </div>
        )}
      </div>
      <table className="sr-only"><caption>{label}</caption><tbody>{rows.map((r) => <tr key={r.key}><th scope="row">{r.key}</th><td>{r.value}</td></tr>)}</tbody></table>
    </div>
  );
}
