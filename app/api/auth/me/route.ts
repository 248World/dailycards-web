import { NextResponse } from 'next/server';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const me = await currentUser(req);
  return me ? NextResponse.json({ user: me }) : NextResponse.json({ user: null }, { status: 401 });
}
