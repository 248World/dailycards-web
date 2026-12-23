import { NextResponse } from 'next/server';
import { recentAudit } from '@/lib/audit';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const me = await currentUser(req);
  if (me?.role !== 'admin') return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  return NextResponse.json({ entries: await recentAudit(50) });
}
