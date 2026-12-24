import { NextResponse } from 'next/server';
import { historyOf } from '@/lib/learn/assessment';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const me = await currentLearner(req);
  const chapterId = new URL(req.url).searchParams.get('chapterId') ?? '';
  return NextResponse.json({ attempts: me ? await historyOf(me.id, chapterId) : [] });
}
