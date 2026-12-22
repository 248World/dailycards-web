import Board from '@/components/Board';
import { publishedCards } from '@/lib/store';

export const revalidate = 60;

export default async function Home() {
  const cards = await publishedCards();
  return (
    <>
      <header className="top">
        <div className="logo"><span className="dot" aria-hidden="true" />DailyCards</div>
        <span className="by">by Varnex Solutions</span>
      </header>
      <Board cards={cards} />
    </>
  );
}
