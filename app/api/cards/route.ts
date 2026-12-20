import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { allCards, publishedCards, removeCard, saveCard } from '@/lib/store';
import { parseCard } from '@/lib/validate';

export const dynamic = 'force-dynamic';

// Public: published cards. Admin (with password header): everything, including scheduled cards.
export async function GET(req: Request) {
  const cards = isAdmin(req) ? await allCards() : await publishedCards();
  return NextResponse.json({ cards });
}

export async function POST(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const parsed = parseCard(await req.json().catch(() => null));
  if (typeof parsed === 'string') return NextResponse.json({ error: parsed }, { status: 400 });
  await saveCard(parsed);
  return NextResponse.json({ card: parsed }, { status: 201 });
}

export async function DELETE(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const id = new URL(req.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id is required' }, { status: 400 });
  await removeCard(id);
  return NextResponse.json({ ok: true });
}
