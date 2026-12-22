'use client';
import { useEffect } from 'react';

// The splash is rendered by the server, so it is visible from the first byte. It is hidden the moment
// the app has actually loaded (hydrated), never on a timer, so it adds no artificial delay.
// The element is only hidden, never removed: React owns it, and removing it breaks later page transitions.
export default function Preloader() {
  useEffect(() => {
    const el = document.getElementById('dc-splash');
    if (!el) return;
    el.classList.add('done');
    el.setAttribute('aria-hidden', 'true');
  }, []);
  return null;
}
