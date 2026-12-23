import Link from 'next/link';
import AccountMenu from './AccountMenu';
import NavLinks from './NavLinks';

export default function SiteHeader() {
  return (
    <header className="top">
      <Link href="/" className="logo"><span className="dot" aria-hidden="true" />DailyCards</Link>
      <NavLinks />
      <div className="top-right"><AccountMenu /></div>
    </header>
  );
}
