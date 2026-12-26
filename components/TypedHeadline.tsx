'use client';
import { useEffect, useState } from 'react';
import { useT } from './I18n';

const SPEED = 55; // ms per character

// Types the headline out one character at a time. Layout never shifts because the
// untyped part is still laid out, just invisible. Screen readers get the full text at once.
export default function TypedHeadline() {
  const { t } = useT();
  const A = t('Learn and apply '), B = t('each day.');
  const total = A.length + B.length;
  const [n, setN] = useState(0);
  const [caret, setCaret] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(total); setCaret(false); return; }
    let i = 0, hide: ReturnType<typeof setTimeout> | undefined;
    const t = setInterval(() => {
      i += 1; setN(i);
      if (i >= total) { clearInterval(t); hide = setTimeout(() => setCaret(false), 2500); }
    }, SPEED);
    return () => { clearInterval(t); if (hide) clearTimeout(hide); };
  }, [total]); // eslint-disable-line react-hooks/exhaustive-deps

  const c = <span className="caret" aria-hidden="true" />;
  const a = Math.min(n, A.length);
  const b = Math.max(0, n - A.length);
  const typing = n < total;
  return (
    <h1 className="typed">
      <noscript><style>{`.hero h1 .ghost{visibility:visible}`}</style></noscript>
      <span className="sr-only">{A + B}</span>
      <span aria-hidden="true">
        {A.slice(0, a)}{n <= A.length && (typing || caret) && c}<span className="ghost">{A.slice(a)}</span>
        <em>{B.slice(0, b)}{n > A.length && (typing || caret) && c}<span className="ghost">{B.slice(b)}</span></em>
      </span>
    </h1>
  );
}
