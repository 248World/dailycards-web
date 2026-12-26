'use client';
import { useT } from './I18n';
import { useId, useState } from 'react';

// Password input with a show/hide button. The button is outside the <label> so clicking it never
// toggles focus, and it is a fixed-size box so the field never changes size when toggled.
export default function PasswordField({ label, value, onChange, autoComplete, minLength, hint }: {
  label: string; value: string; onChange: (v: string) => void; autoComplete: string; minLength?: number; hint?: string;
}) {
  const { t } = useT();
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="pw">
        <input id={id} type={show ? 'text' : 'password'} required minLength={minLength} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete} autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-describedby={hint ? `${id}-h` : undefined} />
        <button type="button" className="pw-toggle" onClick={() => setShow((s) => !s)} aria-pressed={show} aria-label={t(show ? 'Hide password' : 'Show password')}>
          {show ? (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3l18 18" /><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6 0 10 7 10 7a17.7 17.7 0 0 1-3.2 4M6.6 6.6A17.4 17.4 0 0 0 2 12s4 7 10 7c1.7 0 3.2-.4 4.5-1" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
          )}
        </button>
      </div>
      {hint && <span id={`${id}-h`} className="hint">{hint}</span>}
    </div>
  );
}
