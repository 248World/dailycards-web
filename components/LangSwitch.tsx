'use client';
import { useEffect, useRef, useState } from 'react';
import { LANGS } from '@/lib/i18n';
import { useT } from './I18n';

/** Compact language menu for the header ("EN", "FR"), like a site-language picker. Lists are written in each language's own name. */
export default function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useT();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  const cur = LANGS.find((l) => l.id === lang)!;
  return (
    <div className={`lang-switch ${className}`} ref={box}>
      <button type="button" className="lang-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={`${t('Language')}: ${cur.label}`} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
        <span>{cur.short}</span>
      </button>
      {open && (
        <ul className="lang-list" role="listbox" aria-label={t('Language')}>
          {LANGS.map((l) => (
            <li key={l.id} role="option" aria-selected={l.id === lang}>
              <button type="button" lang={l.id} onClick={() => { setLang(l.id); setOpen(false); }}>{l.label}{l.id === lang ? ' ✓' : ''}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
