// Privacy-first visitor analytics. Only aggregate counters are stored: no IP address, no user agent string, no cookie id.
// A visitor is counted once per day through a salted hash of (IP + browser + day) that is kept for two days and never written next to anything else.
// The salt includes the day, so the same person cannot be linked from one day to the next.
import { createHmac } from 'crypto';
import { redis } from '../redis.ts';

export type Kind = 'registered' | 'guest' | 'visitor';
export type Hit = { path: string; ua: string; country: string; city?: string; referrer?: string; host?: string; kind: Kind; returning: boolean; vhash: string };

export interface Store {
  incr(key: string, field: string, by?: number): Promise<void>;
  /** Adds a member to a set that expires after ttlSec. True when it was not there before. */
  sadd(key: string, member: string, ttlSec: number): Promise<boolean>;
  hashes(keys: string[]): Promise<Record<string, number>[]>;
}

const RETAIN = 400 * 86400; // aggregate counters are deleted after about 13 months

export const memoryStore = (): Store => {
  const h = new Map<string, Record<string, number>>(), sets = new Map<string, Set<string>>();
  return {
    async incr(k, f, by = 1) { const o = h.get(k) ?? {}; o[f] = (o[f] ?? 0) + by; h.set(k, o); },
    async sadd(k, m) { const s = sets.get(k) ?? new Set(); const had = s.has(m); s.add(m); sets.set(k, s); return !had; },
    async hashes(keys) { return keys.map((k) => ({ ...(h.get(k) ?? {}) })); },
  };
};

export const redisStore = (): Store => ({
  async incr(k, f, by = 1) { const n = await redis!.hincrby(k, f, by); if (n === by) await redis!.expire(k, RETAIN); },
  async sadd(k, m, ttl) { const r = await redis!.sadd(k, m); if (r === 1) await redis!.expire(k, ttl); return r === 1; },
  async hashes(keys) {
    const p = redis!.pipeline(); keys.forEach((k) => p.hgetall(k));
    return ((await p.exec()) as (Record<string, number | string> | null)[]).map((o) => Object.fromEntries(Object.entries(o ?? {}).map(([a, b]) => [a, Number(b)])));
  },
});

const g = globalThis as unknown as { __dcvisits?: Store };
export const defaultStore = (): Store => (redis ? redisStore() : (g.__dcvisits ??= memoryStore()));

export const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);
const clip = (s: string, n = 40) => s.replace(/[\u0000-\u001f|:]/g, '').slice(0, n);

export function parseUA(ua: string) {
  const device = /iPad|Tablet|PlayBook|Silk|Android(?!.*Mobile)/i.test(ua) ? 'Tablet' : /Mobi|iPhone|iPod|Android/i.test(ua) ? 'Mobile' : 'Desktop';
  const browser = /SamsungBrowser/i.test(ua) ? 'Samsung Internet' : /Edg\//i.test(ua) ? 'Edge' : /OPR\/|Opera/i.test(ua) ? 'Opera' : /Firefox|FxiOS/i.test(ua) ? 'Firefox' : /Chrome|CriOS/i.test(ua) ? 'Chrome' : /Safari/i.test(ua) ? 'Safari' : 'Other';
  const os = /Windows/i.test(ua) ? 'Windows' : /iPhone|iPad|iPod/i.test(ua) ? 'iOS' : /Android/i.test(ua) ? 'Android' : /Mac OS X|Macintosh/i.test(ua) ? 'macOS' : /CrOS/i.test(ua) ? 'ChromeOS' : /Linux/i.test(ua) ? 'Linux' : 'Other';
  return { browser, os, device };
}

export const isBot = (ua: string) => !ua || /bot|crawl|spider|slurp|preview|facebookexternalhit|lighthouse|headless|curl|wget|python-requests/i.test(ua);

/** Only known routes get their own line, so a flood of random URLs cannot create endless counters. */
export function normPath(p: string): string {
  const path = (p.split(/[?#]/)[0] || '/').slice(0, 200);
  const seg = path.split('/').filter(Boolean);
  if (seg.length === 0) return '/';
  if (seg[0] === 'learn') return seg.length === 1 ? '/learn' : `/learn/${clip(seg[1], 60)}`;
  return ['cards', 'login', 'profile', 'reset'].includes(seg[0]) ? `/${seg[0]}` : '/other';
}

export function sourceOf(referrer: string | undefined, host: string | undefined): string {
  if (!referrer) return 'Direct';
  let h = '';
  try { h = new URL(referrer).hostname.replace(/^www\./, ''); } catch { return 'Direct'; }
  if (!h || h === (host ?? '').replace(/^www\./, '').split(':')[0]) return 'Direct';
  if (/(^|\.)(google|bing|duckduckgo|yahoo|baidu|ecosia|brave)\./.test(h)) return 'Search';
  if (/(facebook|instagram|tiktok|twitter|^t\.co$|^x\.com$|linkedin|youtube|reddit|whatsapp|telegram|pinterest)/.test(h)) return 'Social';
  return 'Other website';
}

/** Salted per-day hash. The IP is only used here, in memory, and never stored. */
export const visitorHash = (secret: string, ip: string, ua: string, day: string) =>
  createHmac('sha256', secret).update(`${day}|${ip}|${ua}`).digest('hex').slice(0, 16);

export async function recordVisit(store: Store, hit: Hit, now = Date.now()) {
  const day = dayOf(now), key = `dc:v:${day}`;
  const { browser, os, device } = parseUA(hit.ua);
  await store.incr(key, 'pv'); await store.incr(key, `pv:${hit.kind}`); await store.incr(key, `p:${normPath(hit.path)}`);
  if (!(await store.sadd(`dc:vset:${day}`, hit.vhash, 2 * 86400))) return;
  const cc = /^[A-Z]{2}$/.test(hit.country) ? hit.country : 'ZZ';
  await store.incr(key, 'u'); await store.incr(key, `u:${hit.kind}`);
  if (hit.returning) await store.incr(key, 'ret');
  await store.incr(key, `c:${cc}`);
  if (hit.city) await store.incr(key, `ct:${cc}|${clip(hit.city)}`);
  await store.incr(key, `b:${browser}`); await store.incr(key, `o:${os}`); await store.incr(key, `d:${device}`);
  await store.incr(key, `s:${sourceOf(hit.referrer, hit.host)}`);
}

const top = (agg: Record<string, number>, prefix: string, n = 8) =>
  Object.entries(agg).filter(([k]) => k.startsWith(prefix)).map(([k, v]) => ({ label: k.slice(prefix.length), count: v })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)).slice(0, n);
const sum = (rows: Record<string, number>[], f: string) => rows.reduce((n, r) => n + (r[f] ?? 0), 0);
const merge = (rows: Record<string, number>[]) => { const o: Record<string, number> = {}; for (const r of rows) for (const [k, v] of Object.entries(r)) o[k] = (o[k] ?? 0) + v; return o; };

export type Traffic = {
  at: string; since: string | null;
  totals: { uniqueVisitors: number; pageViews: number; registered: number; guests: number; anonymous: number; returning: number };
  daily: { day: string; visitors: number; views: number }[];
  weekly: { from: string; visitors: number; views: number }[];
  monthly: { month: string; visitors: number; views: number }[];
  pages: { label: string; count: number }[]; countries: { label: string; count: number }[]; cities: { label: string; count: number }[];
  browsers: { label: string; count: number }[]; systems: { label: string; count: number }[]; devices: { label: string; count: number }[]; sources: { label: string; count: number }[];
};

/** Reads the last 90 days. Weekly and monthly numbers add up the daily unique counts, so someone who returns on three days counts three times. */
export async function readTraffic(store: Store, now = Date.now()): Promise<Traffic> {
  const DAYS = 90;
  const days = Array.from({ length: DAYS }, (_, i) => dayOf(now - (DAYS - 1 - i) * 86400000));
  const rows = await store.hashes(days.map((d) => `dc:v:${d}`));
  const last30 = rows.slice(-30), all30 = merge(last30);
  const firstIdx = rows.findIndex((r) => (r.pv ?? 0) > 0);
  const weekly = Array.from({ length: 8 }, (_, w) => { const r = rows.slice(DAYS - (8 - w) * 7, DAYS - (7 - w) * 7); return { from: days[DAYS - (8 - w) * 7], visitors: sum(r, 'u'), views: sum(r, 'pv') }; });
  const months = [...new Set(days.map((d) => d.slice(0, 7)))].slice(-3);
  return {
    at: new Date(now).toISOString(), since: firstIdx < 0 ? null : days[firstIdx],
    totals: { uniqueVisitors: all30.u ?? 0, pageViews: all30.pv ?? 0, registered: all30['u:registered'] ?? 0, guests: all30['u:guest'] ?? 0, anonymous: all30['u:visitor'] ?? 0, returning: all30.ret ?? 0 },
    daily: last30.map((r, i) => ({ day: days[DAYS - 30 + i], visitors: r.u ?? 0, views: r.pv ?? 0 })),
    weekly,
    monthly: months.map((m) => { const r = rows.filter((_, i) => days[i].startsWith(m)); return { month: m, visitors: sum(r, 'u'), views: sum(r, 'pv') }; }),
    pages: top(all30, 'p:'), countries: top(all30, 'c:', 10).map((c) => ({ ...c, label: c.label === 'ZZ' ? 'Unknown' : c.label })),
    cities: top(all30, 'ct:', 8).map((c) => ({ ...c, label: c.label.replace('|', ' · ') })),
    browsers: top(all30, 'b:'), systems: top(all30, 'o:'), devices: top(all30, 'd:'), sources: top(all30, 's:'),
  };
}
