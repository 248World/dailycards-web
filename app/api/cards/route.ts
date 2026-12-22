import { NextResponse } from 'next/server';
import { publishedCards } from '@/lib/store';

export const dynamic = 'force-dynamic';

// Public and read-only: only cards that are published and due.
export async function GET() {
  return NextResponse.json({ cards: await publishedCards() });
}
