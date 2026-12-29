import type { Metadata } from 'next';
import Board from '@/components/Board';
import SiteHeader from '@/components/SiteHeader';
import { frenchCards } from '@/lib/fr-cards';
import { publishedCards } from '@/lib/store';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Daily Cards', description: 'One short programming card a day. Plain-language explainers you can read in a minute.', alternates: { canonical: '/cards' }, openGraph: { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'DailyCards by Varnex Solutions: Learn and apply each day.' }], title: 'Daily Cards', description: 'One short programming card a day.' }, twitter: { card: 'summary_large_image', images: ['/opengraph-image'], title: 'Daily Cards', description: 'One short programming card a day.' } };

export default async function CardsPage() {
  const cards = await publishedCards();
  return (
    <>
      <SiteHeader />
      <Board cards={cards} fr={frenchCards(cards)} />
    </>
  );
}
