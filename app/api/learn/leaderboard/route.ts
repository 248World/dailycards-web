import { NextResponse } from 'next/server';
import { buildLeaderboard, cached, myRank } from '@/lib/learn/insights';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';

// Public list of learners who opted in: display name, XP and level only. The signed-in learner also gets their own rank.
export async function GET(req: Request) {
  const period = new URL(req.url).searchParams.get('period') === 'all' ? 'all' : 'week';
  const board = await cached(`board:${period}`, 5 * 60_000, () => buildLeaderboard(period));
  const me = await currentLearner(req);
  return NextResponse.json({ ...board, me: me ? await myRank(me.id, period) : null }, { headers: { 'cache-control': 'no-store' } });
}
