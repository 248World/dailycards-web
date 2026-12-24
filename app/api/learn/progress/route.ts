import { NextResponse } from 'next/server';
import { continueLearning } from '@/lib/learn/progress';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const me = await currentLearner(req);
  return NextResponse.json({ courses: me ? await continueLearning(me.id) : [] });
}
