import type { Metadata } from 'next';
import Dashboard from '@/components/Dashboard';
import SiteHeader from '@/components/SiteHeader';
import { catalog } from '@/lib/learn/public';
import { CATEGORY_LABEL } from '@/lib/learn/validate';
import { publishedCards } from '@/lib/store';

export const revalidate = 60;
export const metadata: Metadata = { title: { absolute: 'DailyCards by Varnex Solutions | Learn and apply each day' }, alternates: { canonical: '/' } };

export default async function Home() {
  const [{ technologies, courses }, cards] = await Promise.all([catalog(), publishedCards()]);
  return (
    <>
      <SiteHeader />
      <Dashboard technologies={technologies} courses={courses} categories={CATEGORY_LABEL} latest={cards[0] ? { id: cards[0].id, title: cards[0].title } : null} />
    </>
  );
}
