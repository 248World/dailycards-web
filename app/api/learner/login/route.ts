import { NextResponse } from 'next/server';
import { loginWithPassword, publicView } from '@/lib/accounts/store';
import { normalizeEmail } from '@/lib/accounts/validate';
import { setLearnerSession } from '@/lib/learner-session';
import { err, jsonBody, tooMany } from '@/lib/learner-api';
import { clearFailures, clientKey, isLocked, recordFailure } from '@/lib/ratelimit';

export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const key = clientKey(req, 'learner:' + normalizeEmail(body.email));
  if (await isLocked(key)) return tooMany();
  const r = await loginWithPassword(body.email, body.password);
  if (!r.ok) {
    await recordFailure(key);
    return err(r.error, 401);
  }
  await clearFailures(key);
  const res = NextResponse.json({ account: publicView(r.value) });
  setLearnerSession(res, r.value);
  return res;
}
