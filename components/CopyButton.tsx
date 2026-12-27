'use client';
import { useRef, useState } from 'react';
import Icon from './classroom/icons';

/** Copies a code sample. Falls back to a hidden textarea where the clipboard API is unavailable (plain http, older browsers). */
export default function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copy() {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove();
      } catch { ok = false; }
    }
    setState(ok ? 'ok' : 'fail');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2000);
  }

  return (
    <button type="button" className="cb-copy" onClick={copy} aria-label="Copy code">
      <Icon n={state === 'ok' ? 'check' : 'copy'} size={14} />
      <span aria-live="polite">{state === 'ok' ? 'Copied' : state === 'fail' ? 'Press Ctrl+C' : 'Copy'}</span>
    </button>
  );
}
