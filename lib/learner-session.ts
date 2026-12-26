import { NextResponse } from 'next/server';
import { accounts, type Account } from './accounts/store';
import { readSession, signSession } from './accounts/token';
import { sessionSecret } from './secret';

const COOKIE = 'dc_learner';
const DAYS = 30;
/** Remembers that the person has passed the entry screen (and on which day, so a later visit counts as a returning one). Not an identifier. */
export const ENTRY = 'dc_entry';

export function setLearnerSession(res: NextResponse, a: Account) {
  const secret = sessionSecret();
  if (!secret) return;
  res.cookies.set(ENTRY, new Date().toISOString().slice(0, 10), { secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: DAYS * 86400 });
  res.cookies.set(COOKIE, signSession(secret, { sub: a.id, pwv: a.pwv, exp: Date.now() + DAYS * 86400000 }), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: DAYS * 86400,
  });
}

export const clearLearnerSession = (res: NextResponse) => {
  res.cookies.set(COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  res.cookies.set(ENTRY, '', { path: '/', maxAge: 0 });
};

/** The signed-in learner (guest or registered), or null. The identity comes only from the signed cookie. */
export async function currentLearner(req: { headers: Headers }): Promise<Account | null> {
  const secret = sessionSecret();
  if (!secret) return null;
  const raw = (req.headers.get('cookie') ?? '').split(';').map((s) => s.trim()).find((s) => s.startsWith(COOKIE + '='));
  if (!raw) return null;
  const d = readSession(secret, decodeURIComponent(raw.slice(COOKIE.length + 1)));
  if (!d) return null;
  const a = await accounts.get(d.sub);
  // A changed password (pwv) or a suspension ends old sessions immediately.
  return a && a.pwv === d.pwv && !a.suspended ? a : null;
}
