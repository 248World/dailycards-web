import { NextResponse } from 'next/server';
import { deleteAccount } from '@/lib/accounts/store';
import { clearLearnerSession, currentLearner } from '@/lib/learner-session';
import { err, jsonBody } from '@/lib/learner-api';

export async function DELETE(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Not signed in.', 401);
  if (body.confirm !== 'DELETE') return err('Type DELETE to confirm.', 400);
  await deleteAccount(me.id);
  const res = NextResponse.json({ ok: true });
  clearLearnerSession(res);
  return res;
}
