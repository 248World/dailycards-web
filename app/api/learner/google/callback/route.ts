import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';
import { loginWithGoogle } from '@/lib/accounts/store';
import { siteOrigin } from '@/lib/site';
import { setLearnerSession } from '@/lib/learner-session';

const bad = (origin: string, why: string) => {
  const res = NextResponse.redirect(`${origin}/login?error=${why}`);
  res.cookies.set('dc_oauth', '', { path: '/api/learner/google', maxAge: 0 });
  return res;
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = siteOrigin(req);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state') ?? '';
  const cookie = (req.headers.get('cookie') ?? '').split(';').map((s) => s.trim()).find((s) => s.startsWith('dc_oauth='))?.slice(9) ?? '';
  const a = Buffer.from(state), b = Buffer.from(cookie);
  if (!code || !state || a.length !== b.length || !timingSafeEqual(a, b)) return bad(origin, 'google-state');

  const clientId = process.env.GOOGLE_CLIENT_ID, secret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !secret) return bad(origin, 'google-off');
  try {
    // The ID token comes straight from Google's token endpoint over TLS, so its claims can be trusted after the checks below.
    const tr = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ code, client_id: clientId, client_secret: secret, redirect_uri: `${origin}/api/learner/google/callback`, grant_type: 'authorization_code' }),
    });
    if (!tr.ok) return bad(origin, 'google-failed');
    const { id_token } = (await tr.json()) as { id_token?: string };
    const claims = JSON.parse(Buffer.from(String(id_token).split('.')[1], 'base64url').toString());
    const issuerOk = claims.iss === 'https://accounts.google.com' || claims.iss === 'accounts.google.com';
    if (!issuerOk || claims.aud !== clientId || claims.exp * 1000 < Date.now() || !claims.sub || !claims.email) return bad(origin, 'google-failed');

    const r = await loginWithGoogle({ sub: String(claims.sub), email: String(claims.email), emailVerified: claims.email_verified === true, name: claims.name });
    if (!r.ok) return bad(origin, 'google-failed');
    const res = NextResponse.redirect(`${origin}/profile`);
    res.cookies.set('dc_oauth', '', { path: '/api/learner/google', maxAge: 0 });
    setLearnerSession(res, r.value);
    return res;
  } catch {
    return bad(origin, 'google-failed');
  }
}
