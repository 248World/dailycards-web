import { randomBytes } from 'crypto';
import { NextResponse } from 'next/server';
import { siteOrigin } from '@/lib/site';

// Step 1 of Google sign-in: send the browser to Google with a random state that we also keep in a short-lived cookie.
export async function GET(req: Request) {
  const id = process.env.GOOGLE_CLIENT_ID;
  const origin = siteOrigin(req);
  if (!id || !process.env.GOOGLE_CLIENT_SECRET) return NextResponse.redirect(`${origin}/login?error=google-off`);
  const state = randomBytes(24).toString('base64url');
  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  url.search = new URLSearchParams({
    client_id: id, redirect_uri: `${origin}/api/learner/google/callback`, response_type: 'code',
    scope: 'openid email profile', state, prompt: 'select_account',
  }).toString();
  const res = NextResponse.redirect(url);
  res.cookies.set('dc_oauth', state, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/learner/google', maxAge: 600 });
  return res;
}
