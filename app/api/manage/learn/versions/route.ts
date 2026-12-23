import { NextResponse } from 'next/server';
import { versionsOf } from '@/lib/learn/repo';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const me = await currentUser(req);
  if (me?.role !== 'admin') return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  const id = new URL(req.url).searchParams.get('lessonId') ?? '';
  return NextResponse.json({ versions: await versionsOf(id) });
}
