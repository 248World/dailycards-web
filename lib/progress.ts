'use client';

import { useCallback, useEffect, useState } from 'react';
import { isoDay, streakOf } from './streak';

const KEY = 'dailycards:progress:v1';

export type Progress = {
  read: Record<string, string>; // card id -> local date (YYYY-MM-DD) it was marked read
  saved: string[];
};

const empty: Progress = { read: {}, saved: [] };

export const today = isoDay;

/** Streak from a card-id -> day map. */
export const streakFromRead = (read: Record<string, string>) => streakOf(Object.values(read));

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
