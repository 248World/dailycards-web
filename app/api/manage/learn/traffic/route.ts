import { NextResponse } from 'next/server';
import { defaultStore, readTraffic } from '@/lib/analytics/visits';
import { cached } from '@/lib/learn/insights';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

// Admin only. Aggregated counts: raw IP addresses are never collected, so there is nothing to export.
export async function GET(req: Request) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error: 'Sign in first.' }, { status: 401 });
  if (me.role !== 'admin') return NextResponse.json({ error: 'Admins only.' }, { status: 403 });
  return NextResponse.json(await cached('traffic', 2 * 60_000, () => readTraffic(defaultStore())));
}
