import type { Metadata } from 'next';
import Board from '@/components/Board';
import SiteHeader from '@/components/SiteHeader';
import { publishedCards } from '@/lib/store';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Daily Cards | DailyCards', description: 'One short programming card a day.' };

export default async function CardsPage() {
  const cards = await publishedCards();
  return (
    <>
      <SiteHeader />
      <Board cards={cards} />
    </>
  );
}
