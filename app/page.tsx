import Board from '@/components/Board';
import { publishedCards } from '@/lib/store';

export const revalidate = 60;

export default async function Home() {
  const cards = await publishedCards();
  return (
    <>
      <div className="wrap top">
        <div className="logo">DAILYCARDS</div>
        <div className="pill">BY VARNEX SOLUTIONS</div>
      </div>
      <Board cards={cards} />
    </>
  );
}
