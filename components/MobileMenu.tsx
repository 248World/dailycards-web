'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useAccount } from '@/lib/client-account';

const links = [['/', 'Learn'], ['/cards', 'Daily Cards']] as const;

// Slide-in side menu for small screens. The desktop header is unchanged.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { account, loaded } = useAccount();
  const btn = useRef<HTMLButtonElement>(null);
  // The menu grows out of the button that opened it, and shrinks back into it when closed.
  function openMenu() {
    const r = btn.current?.getBoundingClientRect(), p = panel.current;
    if (r && p) {
      p.style.setProperty('--ox', `${r.left + r.width / 2 - (window.innerWidth - p.offsetWidth)}px`);
      p.style.setProperty('--oy', `${r.top + r.height / 2}px`);
    }
    setOpen(true);
  }
  const panel = useRef<HTMLDivElement>(null);

  const active = (href: string) => (href === '/' ? path === '/' || path.startsWith('/learn') : path.startsWith(href));

  // Close when the page changes.
  useEffect(() => { setOpen(false); }, [path]);

  // Lock page scroll, close on Escape, keep Tab inside the menu, and give focus back on close.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const items = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('a,button') ?? []);
    items()[0]?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key !== 'Tab') return;
      const f = items(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    function wide() { if (window.innerWidth > 720) setOpen(false); }
    document.addEventListener('keydown', key);
    window.addEventListener('resize', wide);
    const b = btn.current;
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', key); window.removeEventListener('resize', wide); b?.focus(); };
  }, [open]);

  const label = !loaded ? '' : !account ? 'Sign in' : account.guest ? 'Free Learner' : account.name;
  const href = account ? '/profile' : '/login';

  return (
    <div className="mobile-menu">
      <button ref={btn} type="button" className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="side-menu" onClick={openMenu}>
        <span aria-hidden="true" className="burger"><i /><i /><i /></span>
      </button>
      <div className={`side-backdrop${open ? ' open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="side-menu" ref={panel} className={`side-panel${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} {...(!open ? { inert: true } : {})}>
        <div className="side-head">
          <span className="logo"><span className="dot" aria-hidden="true" />DailyCards</span>
          <button type="button" className="menu-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <span aria-hidden="true" className="x">&times;</span>
          </button>
        </div>
        <nav aria-label="Main" className="side-nav">
          {links.map(([h, l]) => (
            <Link key={h} href={h} aria-current={active(h) ? 'page' : undefined}>{l}</Link>
          ))}
        </nav>
        <div className="side-foot">
          {loaded && <Link className="btn btn-primary" href={href}>{label}</Link>}
          {loaded && account?.guest && <Link className="btn" href="/login?mode=register">Create account</Link>}
        </div>
      </div>
    </div>
  );
}
