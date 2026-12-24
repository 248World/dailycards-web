import { NextResponse } from 'next/server';
import { completeLesson } from '@/lib/learn/progress';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';

// The learner id comes from the signed session cookie. The request only says which lesson.
export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Sign in or enter as a free player to save progress.', 401);
  if (await limited(req, 'complete', 200, 3600)) return tooMany();
  const r = await completeLesson(me.id, String(body.lessonId ?? ''));
  if (!r.ok) return err(r.error === 'locked' ? 'Finish the earlier chapters first.' : 'Lesson not found.', r.error === 'locked' ? 403 : 404);
  return NextResponse.json(r);
}
