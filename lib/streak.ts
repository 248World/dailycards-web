// Pure date and streak helpers (no React, no browser APIs) so they can be tested and reused on the server.
const pad = (n: number) => String(n).padStart(2, '0');

export const isoDay = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const shiftDay = (iso: string, days: number) => {
  const [y, m, d] = iso.split('-').map(Number);
  return isoDay(new Date(y, m - 1, d + days));
};

/** Consecutive-day streak. A streak stays alive until the end of the day after the last qualifying day. */
export function streakOf(daysList: Iterable<string>, now = isoDay()) {
  const days = new Set(daysList);
  let cur = days.has(now) ? now : shiftDay(now, -1);
  let current = 0;
  while (days.has(cur)) { current++; cur = shiftDay(cur, -1); }
  let best = 0, run = 0, prev = '';
  for (const d of Array.from(days).sort()) { run = prev && shiftDay(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return { current, best, doneToday: days.has(now), totalDays: days.size };
}
