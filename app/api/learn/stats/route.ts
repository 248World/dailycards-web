import { NextResponse } from 'next/server';
import { computeStats } from '@/lib/learn/gamify';
import { continueLearning, recordsOf } from '@/lib/learn/progress';
import { err } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';

// XP, level, streak and achievements are worked out here from the learner's own server-side records.
export async function GET(req: Request) {
  const me = await currentLearner(req);
  if (!me) return err('Sign in first.', 401);
  const [recs, courses] = await Promise.all([recordsOf(me.id), continueLearning(me.id)]);
  return NextResponse.json(computeStats(recs, courses.filter((c) => c.completed).length), { headers: { 'cache-control': 'no-store' } });
}
