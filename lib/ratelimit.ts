import { redis } from './redis';

const MAX = 5;
const WINDOW = 15 * 60; // seconds
const g = globalThis as unknown as { __dcrl?: Map<string, { n: number; until: number }> };
const mem = (g.__dcrl ??= new Map());

export const clientKey = (req: Request, username: string) =>
  `dailycards:fail:${(req.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim()}:${username}`;

export async function isLocked(key: string): Promise<boolean> {
  if (redis) return ((await redis.get<number>(key)) ?? 0) >= MAX;
  const m = mem.get(key);
  return !!m && m.until > Date.now() && m.n >= MAX;
}

export async function recordFailure(key: string) {
  if (redis) {
    const n = await redis.incr(key);
    if (n === 1) await redis.expire(key, WINDOW);
    return;
  }
  const m = mem.get(key);
  mem.set(key, { n: (m && m.until > Date.now() ? m.n : 0) + 1, until: Date.now() + WINDOW * 1000 });
}

export async function clearFailures(key: string) {
  if (redis) await redis.del(key);
  else mem.delete(key);
}

/** Fixed-window counter. Returns true while the caller is under the limit; every call counts. */
export async function hit(key: string, max: number, windowSec: number): Promise<boolean> {
  if (redis) {
    const n = await redis.incr(key);
    if (n === 1) await redis.expire(key, windowSec);
    return n <= max;
  }
  const m = mem.get(key);
  const live = m && m.until > Date.now();
  const n = (live ? m.n : 0) + 1;
  mem.set(key, { n, until: live ? m.until : Date.now() + windowSec * 1000 });
  return n <= max;
}

export const clientIp = (req: Request) => (req.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim();
