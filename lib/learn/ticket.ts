import { createHmac, timingSafeEqual } from 'crypto';

// A signed note saying "this lesson page was served at this time". The lesson page issues it; completing the lesson
// sends it back. The server compares the two times, so reading time cannot be faked from the browser, and nothing is
// written when a page is only viewed (so visitors without an account are not tracked).
export const MIN_READ_SECONDS = 15;
const MAX_AGE_SECONDS = 24 * 3600;

const mac = (secret: string, data: string) => createHmac('sha256', secret).update(data).digest('base64url');

export const makeTicket = (secret: string, lessonId: string, now = Date.now()) => {
  const p = `${lessonId}.${Math.floor(now / 1000)}`;
  return `${p}.${mac(secret, p)}`;
};

/** True only for a genuine ticket for this lesson that is old enough (and not absurdly old). */
export function ticketShowsReading(secret: string, ticket: unknown, lessonId: string, now = Date.now()): boolean {
  if (typeof ticket !== 'string' || ticket.length > 200) return false;
  const i = ticket.lastIndexOf('.');
  if (i < 0) return false;
  const p = ticket.slice(0, i), sig = ticket.slice(i + 1);
  const good = Buffer.from(mac(secret, p)), given = Buffer.from(sig);
  if (good.length !== given.length || !timingSafeEqual(good, given)) return false;
  const j = p.lastIndexOf('.');
  if (p.slice(0, j) !== lessonId) return false;
  const age = Math.floor(now / 1000) - Number(p.slice(j + 1));
  return Number.isFinite(age) && age >= MIN_READ_SECONDS && age <= MAX_AGE_SECONDS;
}
