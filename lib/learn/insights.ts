// Leaderboard and analytics, both derived from the same server-side progress records as XP.
// Nothing here is stored as a running total, and nothing personal leaves this module except what a learner opted in to show.
import { Collection } from '../db/kv.ts';
import { accounts, type Account } from '../accounts/store.ts';
import { levelOf, xpFrom, type Rec } from './gamify.ts';
import { continueLearning, recordsOf } from './progress.ts';

const DAY = 86_400_000;
const iso = (t: number) => new Date(t).toISOString();

export type Entry = { rank: number; name: string; xp: number; level: number };
export type Board = { period: 'week' | 'all'; entries: Entry[]; total: number; at: string };

async function rankAll(period: 'week' | 'all', now: number) {
  const people = (await accounts.all()).filter((a) => a.onBoard && !a.guest && !a.suspended);
  const since = period === 'week' ? iso(now - 7 * DAY) : undefined;
  const scored = await Promise.all(people.map(async (a) => {
    const recs = (await recordsOf(a.id)) as Rec[];
    const courses = since ? 0 : (await continueLearning(a.id)).filter((c) => c.completed).length;
    return { id: a.id, name: a.name, xp: xpFrom(recs, courses, since) };
  }));
  const sorted = scored.filter((s) => s.xp > 0).sort((x, y) => y.xp - x.xp || x.name.localeCompare(y.name));
  let rank = 0, prev = -1;
  return sorted.map((s, i) => { if (s.xp !== prev) { rank = i + 1; prev = s.xp; } return { ...s, rank, level: levelOf(s.xp).level }; });
}

/** Ranks only learners who switched the leaderboard on. Guests can never be on it. Ties share a rank. Ids never leave the server. */
export async function buildLeaderboard(period: 'week' | 'all', now = Date.now(), limit = 25): Promise<Board> {
  const ranked = await rankAll(period, now);
  return { period, entries: ranked.slice(0, limit).map(({ rank, name, xp, level }) => ({ rank, name, xp, level })), total: ranked.length, at: iso(now) };
}

/** Where one opted-in learner stands, or null when they are not on the board (or have no XP in the period). */
export async function myRank(accountId: string, period: 'week' | 'all', now = Date.now()) {
  const ranked = await rankAll(period, now);
  const me = ranked.find((r) => r.id === accountId);
  return me ? { rank: me.rank, xp: me.xp, of: ranked.length } : null;
}

export type Analytics = {
  at: string;
  learners: { registered: number; guests: number; newWeek: number; newMonth: number; onBoard: number };
  active: { day: number; week: number; month: number };
  completions: { lessons: number; exercises: number; assessmentsPassed: number; chapters: number };
  perDay: { day: string; active: number; lessons: number }[];
  perCourse: { courseId: string; learners: number; lessonsDone: number }[];
};

const activity = (r: Rec & { courseId?: string }) => /^(l|e|a|c):/.test(r.id) && (r.id[0] !== 'l' || r.engaged !== false);

/** Aggregate numbers only: no names, emails or ids leave this function. */
export async function buildAnalytics(now = Date.now()): Promise<Analytics> {
  const all: Account[] = await accounts.all();
  const live = all.filter((a) => !a.suspended);
  const per = await Promise.all(live.map(async (a) => ({ a, recs: ((await recordsOf(a.id)) as (Rec & { courseId?: string })[]).filter(activity) })));
  const since = (days: number) => iso(now - days * DAY);
  const activeIn = (days: number) => per.filter((p) => p.recs.some((r) => r.at >= since(days))).length;
  const count = (prefix: string) => per.reduce((n, p) => n + p.recs.filter((r) => r.id.startsWith(prefix)).length, 0);
  const perDay = Array.from({ length: 14 }, (_, i) => {
    const day = iso(now - (13 - i) * DAY).slice(0, 10);
    const hit = per.map((p) => p.recs.filter((r) => r.at.slice(0, 10) === day));
    return { day, active: hit.filter((h) => h.length).length, lessons: hit.reduce((n, h) => n + h.filter((r) => r.id.startsWith('l:')).length, 0) };
  });
  const courseMap = new Map<string, { learners: Set<string>; lessonsDone: number }>();
  for (const p of per) for (const r of p.recs) {
    if (!r.courseId) continue;
    const c = courseMap.get(r.courseId) ?? { learners: new Set<string>(), lessonsDone: 0 };
    c.learners.add(p.a.id); if (r.id.startsWith('l:')) c.lessonsDone++;
    courseMap.set(r.courseId, c);
  }
  return {
    at: iso(now),
    learners: {
      registered: live.filter((a) => !a.guest).length, guests: live.filter((a) => a.guest).length,
      newWeek: live.filter((a) => a.createdAt >= since(7)).length, newMonth: live.filter((a) => a.createdAt >= since(30)).length,
      onBoard: live.filter((a) => a.onBoard && !a.guest).length,
    },
    active: { day: activeIn(1), week: activeIn(7), month: activeIn(30) },
    completions: { lessons: count('l:'), exercises: count('e:'), assessmentsPassed: count('a:'), chapters: count('c:') },
    perDay,
    perCourse: [...courseMap].map(([courseId, c]) => ({ courseId, learners: c.learners.size, lessonsDone: c.lessonsDone })).sort((x, y) => y.learners - x.learners),
  };
}

// Both views scan every account, so results are kept for a few minutes instead of being rebuilt on every request.
const cache = new Collection<{ id: string; at: number; data: unknown }>('dc:insights');
export async function cached<T>(key: string, ttlMs: number, build: () => Promise<T>, now = Date.now()): Promise<T> {
  const hit = await cache.get(key);
  if (hit && now - hit.at < ttlMs) return hit.data as T;
  const data = await build();
  await cache.put({ id: key, at: now, data });
  return data;
}
