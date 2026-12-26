import Link from 'next/link';
import AccountMenu from './AccountMenu';
import NavLinks from './NavLinks';
import MobileMenu from './MobileMenu';
import ThemeToggle from './ThemeToggle';
import LangSwitch from './LangSwitch';

export default function SiteHeader() {
  return (
    <header className="top site-top">
      <Link href="/" className="logo"><span className="dot" aria-hidden="true" />DailyCards</Link>
      <NavLinks />
      <div className="top-right"><LangSwitch /><ThemeToggle /><AccountMenu /></div>
      <MobileMenu />
    </header>
  );
}
