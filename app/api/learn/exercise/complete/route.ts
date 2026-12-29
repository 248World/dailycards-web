import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { LANG_COOKIE } from '@/lib/i18n';
import { withLocalUnlocked } from '@/lib/learn/localize';
import { completeExercise } from '@/lib/learn/progress';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';

// The learner id comes from the signed session cookie. Learner code runs only in the learner's own browser,
// so this records what the learner reports; it is never used to award scores or certificates on its own.
export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Sign in or enter as a free player to save progress.', 401);
  if (await limited(req, 'exercise', 200, 3600)) return tooMany();
  await ensureLearnSeed();
  const r = await completeExercise(me.id, String(body.exerciseId ?? ''));
  if (!r.ok) return err(r.error === 'locked' ? 'Finish the earlier chapters first.' : 'Exercise not found.', r.error === 'locked' ? 403 : 404);
  return NextResponse.json(await withLocalUnlocked(r, (await cookies()).get(LANG_COOKIE)?.value ?? 'en'));
}
