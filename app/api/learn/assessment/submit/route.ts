import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { LANG_COOKIE } from '@/lib/i18n';
import { withLocalUnlocked } from '@/lib/learn/localize';
import { submitAssessment } from '@/lib/learn/assessment';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';

// The score is worked out here from the saved answer key. Nothing the browser sends about scores or results is read.
export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Sign in or enter as a free player first.', 401);
  if (await limited(req, 'assess-submit', 60, 3600)) return tooMany();
  const r = await submitAssessment(me.id, String(body.attemptId ?? ''), body.answers);
  if (!r.ok) {
    const map = { not_found: ['Attempt not found.', 404], already_submitted: ['This attempt was already submitted.', 409], expired: ['This attempt expired. Start a new one.', 410] } as const;
    return err(map[r.error][0], map[r.error][1]);
  }
  return NextResponse.json(await withLocalUnlocked(r, (await cookies()).get(LANG_COOKIE)?.value ?? 'en'));
}
