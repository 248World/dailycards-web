import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="foot-inner">
        <p className="foot-brand">Powered by <a href="https://varnexsolutions.com" target="_blank" rel="noopener noreferrer">Varnex Solutions</a></p>
        <nav aria-label="Footer" className="foot-nav">
          <Link href="/">Learn</Link>
          <Link href="/cards">Daily Cards</Link>
          <Link href="/profile">Profile</Link>
        </nav>
      </div>
    </footer>
  );
}
