import type { Metadata } from 'next';
import Dashboard from '@/components/Dashboard';
import SiteHeader from '@/components/SiteHeader';
import { catalog } from '@/lib/learn/public';
import { frenchCards } from '@/lib/fr-cards';
import { localizerFor } from '@/lib/learn/localize';
import { CATEGORY_LABEL } from '@/lib/learn/validate';
import { publishedCards } from '@/lib/store';

export const revalidate = 60;
export const metadata: Metadata = { title: { absolute: 'DailyCards by Varnex Solutions | Learn and apply each day' }, alternates: { canonical: '/' } };

export default async function Home() {
  const [{ technologies, courses }, cards] = await Promise.all([catalog(), publishedCards()]);
  // Approved French course text goes along with the page; the page itself stays cached and the browser picks by language.
  const F = await localizerFor('fr');
  const fr = Object.fromEntries(courses.map((c) => { const x = F.course(c); return [c.id, { title: x.title, description: x.description }]; }));
  return (
    <>
      <SiteHeader />
      <Dashboard technologies={technologies} courses={courses} fr={fr} categories={CATEGORY_LABEL} latest={cards[0] ? { id: cards[0].id, title: cards[0].title, fr: frenchCards([cards[0]])[cards[0].id]?.title } : null} />
    </>
  );
}
