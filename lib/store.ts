import { Redis } from '@upstash/redis';
import { SEED } from './seed';
import { Card } from './types';

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

// Without Redis (local dev) cards live in memory and reset on restart.
const memory = new Map<string, Card>(SEED.map((c) => [c.id, c]));

const KEY = 'dailycards:cards';

export const today = () => new Date().toISOString().slice(0, 10);

export async function allCards(): Promise<Card[]> {
  let list: Card[];
  if (redis) {
    const h = await redis.hgetall<Record<string, Card>>(KEY);
    list = h && Object.keys(h).length ? Object.values(h) : SEED;
  } else {
    list = [...memory.values()];
  }
  return list.sort((a, b) => b.publishOn.localeCompare(a.publishOn));
}

export async function publishedCards(): Promise<Card[]> {
  const t = today();
  return (await allCards()).filter((c) => c.publishOn <= t);
}

export async function saveCard(c: Card) {
  if (redis) {
    // First write: copy the seed so it is not lost once the hash exists.
    const existing = await redis.hlen(KEY);
    if (!existing) await redis.hset(KEY, Object.fromEntries(SEED.map((s) => [s.id, s])));
    await redis.hset(KEY, { [c.id]: c });
  } else memory.set(c.id, c);
}

export async function removeCard(id: string) {
  if (redis) {
    const existing = await redis.hlen(KEY);
    if (!existing) await redis.hset(KEY, Object.fromEntries(SEED.map((s) => [s.id, s])));
    await redis.hdel(KEY, id);
  } else memory.delete(id);
}
