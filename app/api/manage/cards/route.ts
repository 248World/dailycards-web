import { NextResponse } from 'next/server';
import { currentUser, isJson } from '@/lib/session';
import { allCards, getCard, putCard, statusOf } from '@/lib/store';
import { parseCard } from '@/lib/validate';
import { Card } from '@/lib/types';

export const dynamic = 'force-dynamic';
const no = (error: string, status: number) => NextResponse.json({ error }, { status });

// Admins see everything. Writers see only their own cards (not trashed).
export async function GET(req: Request) {
  const me = await currentUser(req);
  if (!me) return no('Sign in first.', 401);
  const all = await allCards();
  const cards = me.role === 'admin' ? all : all.filter((c) => c.createdBy === me.username && statusOf(c) !== 'trashed');
  return NextResponse.json({ cards });
}

// Create or update the content of a card. Status changes go through /api/manage/cards/[id].
export async function POST(req: Request) {
  const me = await currentUser(req);
  if (!me) return no('Sign in first.', 401);
  if (!isJson(req)) return no('Bad request.', 415);
  const parsed = parseCard(await req.json().catch(() => null));
  if (typeof parsed === 'string') return no(parsed, 400);

  const existing = await getCard(parsed.id);
  if (existing) {
    const ownDraft = existing.createdBy === me.username && statusOf(existing) === 'draft';
    if (me.role !== 'admin' && !ownDraft) return no('You can only edit your own drafts.', 403);
  }
  const card: Card = {
    ...existing,
    ...parsed,
    status: existing ? statusOf(existing) : 'draft',
    createdBy: existing?.createdBy ?? me.username,
    updatedBy: me.username,
    updatedAt: new Date().toISOString(),
  };
  await putCard(card);
  return NextResponse.json({ card }, { status: existing ? 200 : 201 });
}
