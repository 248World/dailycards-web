import { createHmac, timingSafeEqual } from 'crypto';
import { NextResponse } from 'next/server';
import { getUser } from './users';
import { Role } from './types';

const COOKIE = 'dc_session';
const DAYS = 7;

// Session secret: SESSION_SECRET if set, otherwise derived from ADMIN_PASSWORD.
const secret = () => {
  const s = process.env.SESSION_SECRET;
  if (s) return s;
  const p = process.env.ADMIN_PASSWORD;
  return p ? createHmac('sha256', 'dailycards-session').update(p).digest('hex') : null;
};

export const configured = () => secret() !== null;

const mac = (data: string) => createHmac('sha256', secret()!).update(data).digest('base64url');

export function makeToken(username: string): string {
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + DAYS * 86400000 })).toString('base64url');
  return `${payload}.${mac(payload)}`;
}

export function setSession(res: NextResponse, username: string) {
  res.cookies.set(COOKIE, makeToken(username), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: DAYS * 86400,
  });
}

export function clearSession(res: NextResponse) {
  res.cookies.set(COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
}

export type Me = { username: string; role: Role };

// Reads the cookie, checks the signature and expiry, then re-checks the account still exists.
export async function currentUser(req: Request): Promise<Me | null> {
  if (!configured()) return null;
  const raw = (req.headers.get('cookie') ?? '').split(';').map((s) => s.trim()).find((s) => s.startsWith(COOKIE + '='));
  if (!raw) return null;
  const [payload, sig] = decodeURIComponent(raw.slice(COOKIE.length + 1)).split('.');
  if (!payload || !sig) return null;
  const good = Buffer.from(mac(payload));
  const given = Buffer.from(sig);
  if (good.length !== given.length || !timingSafeEqual(good, given)) return null;
  let data: { u: string; exp: number };
  try { data = JSON.parse(Buffer.from(payload, 'base64url').toString()); } catch { return null; }
  if (!data.u || data.exp < Date.now()) return null;
  if (data.u === 'owner') return { username: 'owner', role: 'admin' };
  const u = await getUser(data.u);
  return u ? { username: u.username, role: u.role } : null;
}

// Only JSON bodies are accepted for changes. A cross-site form cannot send this content type.
export const isJson = (req: Request) => (req.headers.get('content-type') ?? '').includes('application/json');
