import { NextResponse } from 'next/server';
import { resetPassword } from '@/lib/accounts/store';
import { setLearnerSession } from '@/lib/learner-session';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';

export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  if (await limited(req, 'reset', 10, 3600)) return tooMany();
  const r = await resetPassword(body.token, body.password);
  if (!r.ok) return err(r.error, 400);
  // The old password stopped working and every older session was invalidated; sign in with the new one.
  const res = NextResponse.json({ ok: true });
  setLearnerSession(res, r.value);
  return res;
}
