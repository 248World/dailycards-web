import { NextResponse } from 'next/server';
import { createGuest, publicView } from '@/lib/accounts/store';
import { currentLearner, setLearnerSession } from '@/lib/learner-session';
import { jsonBody, limited, tooMany } from '@/lib/learner-api';

// Guests are real but temporary accounts with no privileges. The id lives only in a signed, HttpOnly cookie.
export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const existing = await currentLearner(req);
  if (existing) return NextResponse.json({ account: publicView(existing) });
  if (await limited(req, 'guest', 20, 3600)) return tooMany();
  const g = await createGuest();
  const res = NextResponse.json({ account: publicView(g) });
  setLearnerSession(res, g);
  return res;
}
