'use client';
import { useEffect, useState } from 'react';
import { useT } from './I18n';

const KEY = 'dc-theme';

function apply(t: 'light' | 'dark') {
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#0B1120' : '#F8FAFC');
}

/** Light/dark switch. The saved choice wins; with no choice the device setting is followed. */
export default function ThemeToggle({ withLabel = false, className = '' }: { withLabel?: boolean; className?: string }) {
  const [dark, setDark] = useState(false);
  const { t } = useT();

  useEffect(() => {
    const cur = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    setDark(cur === 'dark'); apply(cur);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(KEY); } catch { /* storage unavailable */ }
      if (saved) return;
      apply(mq.matches ? 'dark' : 'light'); setDark(mq.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  function toggle() {
    const next = dark ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('theme-anim');
    apply(next); setDark(next === 'dark');
    try { localStorage.setItem(KEY, next); } catch { /* storage unavailable */ }
    window.setTimeout(() => root.classList.remove('theme-anim'), 400);
  }

  return (
    <button type="button" className={`theme-btn ${className}`} onClick={toggle} aria-pressed={dark} aria-label={withLabel ? undefined : t('Dark theme')}>
      <svg className="i-moon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      <svg className="i-sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      {withLabel && <span>{t('Dark theme')}</span>}
    </button>
  );
}
