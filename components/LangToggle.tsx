'use client';
import { LANGS } from '@/lib/i18n';
import { useT } from './I18n';

/** Two-option language switch: one tap flips between the languages. */
export default function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useT();
  return (
    <div className={`lang-toggle ${className}`} role="group" aria-label={t('Language')}>
      {LANGS.map((l) => (
        <button key={l.id} type="button" lang={l.id} aria-pressed={l.id === lang} aria-label={l.label} onClick={() => setLang(l.id)}>{l.short}</button>
      ))}
    </div>
  );
}
