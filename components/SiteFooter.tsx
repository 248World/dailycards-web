import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="foot-inner">
        <p className="foot-brand"><strong>DailyCards</strong> by Varnex Solutions. Learn and apply each day.</p>
        <nav aria-label="Footer" className="foot-nav">
          <Link href="/">Learn</Link>
          <Link href="/cards">Daily Cards</Link>
          <Link href="/profile">Profile</Link>
        </nav>
      </div>
    </footer>
  );
}
