'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useT } from './I18n';

const links = [['/', 'Learn'], ['/cards', 'Card of the Day']] as const;

export default function NavLinks() {
  const path = usePathname();
  const { t } = useT();
  const active = (href: string) => (href === '/' ? path === '/' || path.startsWith('/learn') : path.startsWith(href));
  return (
    <nav className="nav" aria-label={t('Main')}>
      {links.map(([href, label]) => (
        <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}>{t(label)}</Link>
      ))}
    </nav>
  );
}
