// French text for the built-in Card of the Day cards. Written by AI and read through by the site owner. Each entry is tied to a fingerprint of the
// English card it was written for, so if an admin edits the English card the French stops applying and the card shows in English until updated.
import { createHash } from 'node:crypto';
import type { Card } from './types.ts';
import { FR_CARDS } from './fr-cards-data.ts';

export type FrCard = { title: string; tag: string; deck: string; intro?: string; items?: { head: string; body: string }[]; note?: string };

/** The translatable part of a card, in a fixed key order so the fingerprint is stable. */
export const cardSource = (c: Card): FrCard => ({
  title: c.title, tag: c.tag, deck: c.deck,
  ...(c.intro ? { intro: c.intro } : {}),
  ...(c.items ? { items: c.items.map((i) => ({ head: i.head, body: i.body })) } : {}),
  ...(c.note ? { note: c.note } : {}),
});
export const cardFingerprint = (c: Card) => createHash('sha1').update(JSON.stringify(cardSource(c))).digest('hex').slice(0, 16);

/** French text for the cards that have it and whose English is unchanged, keyed by card id. */
export function frenchCards(cards: Card[]): Record<string, FrCard> {
  const out: Record<string, FrCard> = {};
  for (const c of cards) { const f = FR_CARDS[c.id]; if (f && f.src === cardFingerprint(c)) out[c.id] = f.fr; }
  return out;
}
