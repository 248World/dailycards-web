import { redis } from './redis';
import { SEED } from './seed';
import { Card } from './types';

const KEY = 'dailycards:cards';
const SEEDED = 'dailycards:seeded';

const seedCards = (): Card[] => SEED.map((c) => ({ ...c, status: 'published', createdBy: 'legacy' }));
const memory = new Map<string, Card>(seedCards().map((c) => [c.id, c]));

export const today = () => new Date().toISOString().slice(0, 10);

// Older cards have no status and count as published.
export const statusOf = (c: Card) => c.status ?? 'published';
export const isLive = (c: Card) => statusOf(c) === 'published' && c.publishOn <= today();

async function ensureSeed() {
  if (!redis) return;
  if (await redis.get(SEEDED)) return;
  // Only seed an empty database. An existing deployment keeps what it already has.
  if (!(await redis.hlen(KEY))) await redis.hset(KEY, Object.fromEntries(seedCards().map((c) => [c.id, c])));
  await redis.set(SEEDED, '1');
}

export async function allCards(): Promise<Card[]> {
  let list: Card[];
  if (redis) {
    await ensureSeed();
    const h = await redis.hgetall<Record<string, Card>>(KEY);
    list = h ? Object.values(h) : [];
  } else list = [...memory.values()];
  return list.sort((a, b) => b.publishOn.localeCompare(a.publishOn) || a.title.localeCompare(b.title));
}

export const publishedCards = async () => (await allCards()).filter(isLive);

export async function getCard(id: string): Promise<Card | null> {
  if (redis) {
    await ensureSeed();
    return (await redis.hget<Card>(KEY, id)) ?? null;
  }
  return memory.get(id) ?? null;
}

export async function putCard(c: Card) {
  if (redis) {
    await ensureSeed();
    await redis.hset(KEY, { [c.id]: c });
  } else memory.set(c.id, c);
}

export async function purgeCard(id: string) {
  if (redis) await redis.hdel(KEY, id);
  else memory.delete(id);
}
