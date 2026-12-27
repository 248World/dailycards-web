'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useAccount } from '@/lib/client-account';
import ThemeToggle from './ThemeToggle';
import LangSwitch from './LangSwitch';
import { useT } from './I18n';
import { useAuthModal } from './AuthModal';

const links = [['/', 'Learn'], ['/cards', 'Card of the Day']] as const;

// Phone menu: a panel that slides in from the right, full height. The same button turns into an X and closes it.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { account, loaded } = useAccount();
  const { t } = useT();
  const { openAuth } = useAuthModal();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const active = (href: string) => (href === '/' ? path === '/' || path.startsWith('/learn') : path.startsWith(href));

  const toggle = () => setOpen((o) => !o);

  useEffect(() => { setOpen(false); }, [path]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const cycle = () => [btn.current, ...Array.from(panel.current?.querySelectorAll<HTMLElement>('a,button') ?? [])].filter(Boolean) as HTMLElement[];
    cycle()[1]?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); return; }
      if (e.key !== 'Tab') return;
      const f = cycle(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    function wide() { if (window.innerWidth > 720) setOpen(false); }
    document.addEventListener('keydown', key);
    window.addEventListener('resize', wide);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', key); window.removeEventListener('resize', wide); };
  }, [open]);

  const label = !loaded || !account ? '' : account.guest ? t('Free Learner') : account.name;
  const href = account ? '/profile' : '/login';

  return (
    <div className="mobile-menu">
      <button ref={btn} type="button" className="menu-btn" aria-label={open ? t('Close menu') : t('Open menu')} aria-expanded={open} aria-controls="side-menu" onClick={toggle}>
        <span aria-hidden="true" className="burger"><i /><i /><i /></span>
      </button>
      <div className={`side-backdrop${open ? ' open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="side-menu" ref={panel} className={`drop-panel${open ? ' open' : ''}`} role="dialog" aria-label={t('Menu')} aria-hidden={!open} {...(!open ? { inert: true } : {})}>
        <p className="drop-title">{t('Menu')}</p>
        <div className="drop-acct">
          {loaded && !account && (
            <>
              <p className="drop-hello">{t('Welcome to DailyCards')}</p>
              <div className="drop-btns">
                <button type="button" className="btn btn-primary" onClick={() => { setOpen(false); openAuth({ mode: 'register' }); }}>{t('Sign up')}</button>
                <button type="button" className="btn" onClick={() => { setOpen(false); openAuth({ mode: 'login' }); }}>{t('Log in')}</button>
              </div>
            </>
          )}
          {loaded && account && (
            <>
              <Link className="drop-who" href={href}><b>{label}</b><span>{t('View profile')}</span></Link>
              {account.guest && <Link className="btn" href="/login?mode=register">{t('Create account')}</Link>}
            </>
          )}
        </div>
        <nav aria-label={t('Main')} className="drop-nav">
          {links.map(([h, l]) => (
            <Link key={h} href={h} aria-current={active(h) ? 'page' : undefined}>{t(l)}</Link>
          ))}
          {loaded && account && <Link href="/profile" aria-current={path.startsWith('/profile') ? 'page' : undefined}>{t('Profile')}</Link>}
        </nav>
        <div className="drop-foot">
          <ThemeToggle withLabel className="theme-row" />
          <LangSwitch className="lang-row" />
        </div>
      </div>
    </div>
  );
}
