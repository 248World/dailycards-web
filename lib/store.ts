import { redis } from './redis';
import { Collection } from './db/kv';
import { SEED } from './seed';
import { Card } from './types';

const SEEDED = 'dailycards:seeded';

// Same Redis hash as before (dailycards:cards), so existing cards are untouched.
const cards = new Collection<Card>('dailycards:cards');

const seedCards = (): Card[] => SEED.map((c) => ({ ...c, status: 'published', createdBy: 'legacy' }));
let memorySeeded = false;

export const today = () => new Date().toISOString().slice(0, 10);

// Older cards have no status and count as published.
export const statusOf = (c: Card) => c.status ?? 'published';
export const isLive = (c: Card) => statusOf(c) === 'published' && c.publishOn <= today();

async function ensureSeed() {
  if (!redis) {
    if (!memorySeeded) { memorySeeded = true; for (const c of seedCards()) await cards.put(c); }
    return;
  }
  if (await redis.get(SEEDED)) return;
  // Only seed an empty database. An existing deployment keeps what it already has.
  if (!(await cards.count())) for (const c of seedCards()) await cards.put(c);
  await redis.set(SEEDED, '1');
}

export async function allCards(): Promise<Card[]> {
  await ensureSeed();
  return (await cards.all()).sort((a, b) => b.publishOn.localeCompare(a.publishOn) || a.title.localeCompare(b.title));
}

export const publishedCards = async () => (await allCards()).filter(isLive);

export async function getCard(id: string): Promise<Card | null> {
  await ensureSeed();
  return cards.get(id);
}

export async function putCard(c: Card) {
  await ensureSeed();
  await cards.put(c);
}

export async function purgeCard(id: string) {
  await cards.del(id);
}
