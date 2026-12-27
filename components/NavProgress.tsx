'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/**
 * A thin bar along the top that starts when a link to another page is clicked and finishes when the new page has arrived.
 * Pages are built on the server, so without it a slow connection shows nothing at all between the click and the new page.
 */
export default function NavProgress() {
  const path = usePathname();
  const [p, setP] = useState(0);
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const guard = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stop = () => { if (timer.current) clearInterval(timer.current); if (guard.current) clearTimeout(guard.current); timer.current = guard.current = null; };
  const start = () => {
    stop(); setOn(true); setP(0.12);
    timer.current = setInterval(() => setP((v) => v + (0.9 - v) * 0.12), 180);
    guard.current = setTimeout(finish, 8000);
  };
  const finish = () => { stop(); setP(1); setTimeout(() => { setOn(false); setP(0); }, 260); };

  useEffect(() => { finish(); /* the new page has arrived */ return stop; }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.pathname === location.pathname) return;
      // Runs before the link's own handler. Wait a tick, and skip it if the click opened the sign-in pop-up instead of navigating.
      setTimeout(() => { if (!document.querySelector('.auth-back')) start(); }, 0);
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className={`navbar-progress${on ? ' on' : ''}`} aria-hidden="true"><span style={{ transform: `scaleX(${p})` }} /></div>;
}
