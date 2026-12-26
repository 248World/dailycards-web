'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Sends one anonymous page view per navigation. Skipped for admin pages and for visitors who send Do Not Track or Global Privacy Control.
export default function Tracker() {
  const path = usePathname();
  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.doNotTrack === '1' || nav.globalPrivacyControl || path.startsWith('/admin') || document.body.dataset.noTrack) return;
    fetch('/api/track', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ path, referrer: document.referrer }), keepalive: true }).catch(() => {});
  }, [path]);
  return null;
}
