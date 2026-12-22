import { NextResponse } from 'next/server';
import { register, publicView } from '@/lib/accounts/store';
import { currentLearner, setLearnerSession } from '@/lib/learner-session';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';

export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  if (await limited(req, 'register', 10, 3600)) return tooMany();
  // If the visitor is a guest, that guest account is upgraded so its data carries over.
  const me = await currentLearner(req);
  const r = await register({ email: body.email, password: body.password, name: body.name }, me?.guest ? me.id : undefined);
  if (!r.ok) return err(r.error, 400);
  const res = NextResponse.json({ account: publicView(r.value) });
  setLearnerSession(res, r.value);
  return res;
}
