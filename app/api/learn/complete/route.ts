import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { LANG_COOKIE } from '@/lib/i18n';
import { withLocalUnlocked } from '@/lib/learn/localize';
import { completeLesson } from '@/lib/learn/progress';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';
import { ticketShowsReading } from '@/lib/learn/ticket';
import { sessionSecret } from '@/lib/secret';

// The learner id comes from the signed session cookie. The request only says which lesson.
export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Sign in or enter as a free player to save progress.', 401);
  if (await limited(req, 'complete', 200, 3600)) return tooMany();
  const lessonId = String(body.lessonId ?? '');
  const secret = sessionSecret();
  const engaged = !secret || ticketShowsReading(secret, body.ticket, lessonId); // no ticket, or too quick: progress yes, XP no
  const r = await completeLesson(me.id, lessonId, engaged);
  if (!r.ok) return err(r.error === 'locked' ? 'Finish the earlier chapters first.' : 'Lesson not found.', r.error === 'locked' ? 403 : 404);
  return NextResponse.json(await withLocalUnlocked(r, (await cookies()).get(LANG_COOKIE)?.value ?? 'en'));
}
