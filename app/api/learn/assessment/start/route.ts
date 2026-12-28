import { NextResponse } from 'next/server';
import { startAssessment } from '@/lib/learn/assessment';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { getT } from '@/lib/i18n-server';
import { localizerFor } from '@/lib/learn/localize';

const MESSAGES = {
  no_assessment: ['This chapter has no assessment.', 404],
  locked: ['Finish the earlier chapters first.', 403],
  lessons_incomplete: ['Complete every lesson in this chapter before the assessment.', 403],
  exercises_incomplete: ['Complete the practice exercises before the assessment.', 403],
  bank_low: ['This assessment is being prepared. We have let the team know.', 503],
} as const;

export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Sign in or enter as a free player first.', 401);
  if (await limited(req, 'assess-start', 60, 3600)) return tooMany();
  await ensureLearnSeed();
  const L = await localizerFor((await getT()).lang);
  const r = await startAssessment(me.id, String(body.chapterId ?? ''), Math.random, L.question);
  if (!r.ok) { const [m, s] = MESSAGES[r.error]; return NextResponse.json({ error: m, code: r.error }, { status: s }); }
  return NextResponse.json(r);
}
