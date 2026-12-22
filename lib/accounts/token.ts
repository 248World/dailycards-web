import { createHmac, timingSafeEqual } from 'crypto';

export type SessionData = { sub: string; pwv: number; exp: number };

const mac = (secret: string, data: string) => createHmac('sha256', secret).update(data).digest('base64url');

export function signSession(secret: string, d: SessionData): string {
  const payload = Buffer.from(JSON.stringify(d)).toString('base64url');
  return `${payload}.${mac(secret, payload)}`;
}

/** Returns the payload only if the signature matches and the token has not expired. */
export function readSession(secret: string, token: string, now = Date.now()): SessionData | null {
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const good = Buffer.from(mac(secret, payload));
  const given = Buffer.from(sig);
  if (good.length !== given.length || !timingSafeEqual(good, given)) return null;
  try {
    const d = JSON.parse(Buffer.from(payload, 'base64url').toString()) as SessionData;
    return typeof d.sub === 'string' && typeof d.pwv === 'number' && d.exp > now ? d : null;
  } catch { return null; }
}
