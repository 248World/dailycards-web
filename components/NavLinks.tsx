'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [['/', 'Learn'], ['/cards', 'Daily Cards'], ['/leaderboard', 'Leaderboard']] as const;

export default function NavLinks() {
  const path = usePathname();
  const active = (href: string) => (href === '/' ? path === '/' || path.startsWith('/learn') : path.startsWith(href));
  return (
    <nav className="nav" aria-label="Main">
      {links.map(([href, label]) => (
        <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
