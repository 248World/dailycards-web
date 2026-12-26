import { NextResponse } from 'next/server';
import { buildAnalytics, cached } from '@/lib/learn/insights';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

// Admin only. Aggregate counts: no names, emails or account ids.
export async function GET(req: Request) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error: 'Sign in first.' }, { status: 401 });
  if (me.role !== 'admin') return NextResponse.json({ error: 'Admins only.' }, { status: 403 });
  return NextResponse.json(await cached('analytics', 5 * 60_000, () => buildAnalytics()), { headers: { 'cache-control': 'no-store' } });
}
