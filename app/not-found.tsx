import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="wrap not-found">
        <p className="muted">404</p>
        <h1>We could not find that page</h1>
        <p className="lead">The link may be old or mistyped. Here is where you can go instead.</p>
        <p className="locked-actions">
          <Link className="btn btn-primary" href="/">Browse courses</Link>
          <Link className="btn" href="/cards">Today’s card</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
