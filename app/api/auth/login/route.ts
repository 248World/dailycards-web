import { NextResponse } from 'next/server';
import { clearFailures, clientKey, isLocked, recordFailure } from '@/lib/ratelimit';
import { configured, isJson, setSession } from '@/lib/session';
import { verifyLogin } from '@/lib/users';

export async function POST(req: Request) {
  if (!configured()) return NextResponse.json({ error: 'Server is not configured. Set ADMIN_PASSWORD in Vercel.' }, { status: 503 });
  if (!isJson(req)) return NextResponse.json({ error: 'Bad request.' }, { status: 415 });
  const body = await req.json().catch(() => null);
  const username = String(body?.username ?? '').trim().toLowerCase().slice(0, 40);
  const password = String(body?.password ?? '').slice(0, 200);
  const key = clientKey(req, username);

  if (await isLocked(key)) return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });
  if (!username || !(await verifyLogin(username, password))) {
    await recordFailure(key);
    return NextResponse.json({ error: 'Wrong username or password.' }, { status: 401 });
  }
  await clearFailures(key);
  const res = NextResponse.json({ ok: true });
  setSession(res, username);
  return res;
}
