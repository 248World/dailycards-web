import { NextResponse } from 'next/server';
import { publicView, updateProfile } from '@/lib/accounts/store';
import { currentLearner } from '@/lib/learner-session';
import { err, jsonBody } from '@/lib/learner-api';

// The account id comes from the signed session, never from the request, so one learner cannot edit another.
export async function PATCH(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Not signed in.', 401);
  const a = await updateProfile(me.id, { name: body.name, techs: body.techs, onBoard: body.onBoard });
  return a ? NextResponse.json({ account: publicView(a) }) : err('Not found.', 404);
}
