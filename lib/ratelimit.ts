import { redis } from './redis';

const MAX = 5;
const WINDOW = 15 * 60; // seconds
const mem = new Map<string, { n: number; until: number }>();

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
