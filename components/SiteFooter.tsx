'use client';
import Link from 'next/link';
import { useT } from './I18n';

export default function SiteFooter() {
  const { t } = useT();
  return (
    <footer className="site-footer">
      <div className="foot-inner">
        <p className="foot-brand">{t('Powered by')} <a href="https://varnexsolutions.com" target="_blank" rel="noopener noreferrer">Varnex Solutions</a></p>
        <nav aria-label={t('Footer')} className="foot-nav">
          <Link href="/">{t('Learn')}</Link>
          <Link href="/cards">{t('Card of the Day')}</Link>
          <Link href="/profile">{t('Profile')}</Link>
        </nav>
      </div>
    </footer>
  );
}
