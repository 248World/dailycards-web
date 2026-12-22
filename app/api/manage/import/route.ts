import { NextResponse } from 'next/server';
import { currentUser, isJson } from '@/lib/session';
import { putCard } from '@/lib/store';
import { parseCard } from '@/lib/validate';
import { Card, Status } from '@/lib/types';

const statuses: Status[] = ['draft', 'review', 'published', 'trashed'];

// Restore from a backup file. Cards with the same id are overwritten.
export async function POST(req: Request) {
  const me = await currentUser(req);
  if (me?.role !== 'admin') return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  if (!isJson(req)) return NextResponse.json({ error: 'Bad request.' }, { status: 415 });
  const b = await req.json().catch(() => null);
  const list: any[] = Array.isArray(b?.cards) ? b.cards.slice(0, 500) : [];
  let ok = 0;
  const skipped: string[] = [];
  for (const raw of list) {
    const p = parseCard(raw);
    if (typeof p === 'string') { skipped.push(`${raw?.title ?? raw?.id ?? '?'}: ${p}`); continue; }
    const card: Card = {
      ...p,
      status: statuses.includes(raw?.status) ? raw.status : 'draft',
      createdBy: String(raw?.createdBy ?? me.username).slice(0, 40),
      updatedBy: me.username,
      updatedAt: new Date().toISOString(),
    };
    await putCard(card);
    ok++;
  }
  return NextResponse.json({ restored: ok, skipped });
}
