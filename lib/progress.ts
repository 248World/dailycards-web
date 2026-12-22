'use client';

import { useCallback, useEffect, useState } from 'react';

const KEY = 'dailycards:progress:v1';

export type Progress = {
  read: Record<string, string>; // card id -> local date (YYYY-MM-DD) it was marked read
  saved: string[];
};

const empty: Progress = { read: {}, saved: [] };

export const today = (d = new Date()) => {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

const shift = (iso: string, days: number) => {
  const [y, m, d] = iso.split('-').map(Number);
  return today(new Date(y, m - 1, d + days));
};

/** Consecutive days with at least one card read. A streak stays alive until the end of the day after the last read. */
export function streakOf(read: Record<string, string>) {
  const days = new Set(Object.values(read));
  let cur = days.has(today()) ? today() : shift(today(), -1);
  let n = 0;
  while (days.has(cur)) { n++; cur = shift(cur, -1); }
  // best streak
  const sorted = Array.from(days).sort();
  let best = 0, run = 0, prev = '';
  for (const d of sorted) { run = prev && shift(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return { current: n, best, doneToday: days.has(today()) };
}

export function useProgress() {
  const [p, setP] = useState<Progress>(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && typeof raw === 'object') setP({ read: raw.read && typeof raw.read === 'object' ? raw.read : {}, saved: Array.isArray(raw.saved) ? raw.saved : [] });
    } catch {}
    setReady(true);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setP((prev) => {
      const next = fn(prev);
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const toggleRead = useCallback((id: string) => update((s) => {
    const read = { ...s.read };
    if (read[id]) delete read[id]; else read[id] = today();
    return { ...s, read };
  }), [update]);

  const toggleSaved = useCallback((id: string) => update((s) => ({
    ...s, saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id],
  })), [update]);

  return { ...p, ready, toggleRead, toggleSaved };
}
