'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm, { type AuthMode } from './AuthForm';
import { useT } from './I18n';

type Open = { mode?: AuthMode; next?: string; reason?: string };
const Ctx = createContext<{ openAuth: (o?: Open) => void }>({ openAuth: () => {} });
export const useAuthModal = () => useContext(Ctx);

/** The log in / sign up pop-up. People read the site first and are asked when they act, for example when they open a course. */
export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Open | null>(null);
  const openAuth = useCallback((o: Open = {}) => setState(o), []);
  return <Ctx.Provider value={{ openAuth }}>{children}{state && <Modal {...state} onClose={() => setState(null)} />}</Ctx.Provider>;
}

function Modal({ mode, next, reason, onClose }: Open & { onClose: () => void }) {
  const { t } = useT();
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow, opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    box.current?.querySelector<HTMLElement>('input,button')?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !box.current) return;
      const f = Array.from(box.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled])'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', key); opener?.focus?.(); };
  }, [onClose]);

  // After signing in the page is reloaded (or the chosen course opened) so the header and every panel pick up the new session.
  const done = () => { if (next) window.location.assign(next); else { router.refresh(); window.location.reload(); } };

  return (
    <div className="auth-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="auth-card auth-modal" role="dialog" aria-modal="true" aria-labelledby="am-title" ref={box}>
        <button type="button" className="sheet-x" onClick={onClose} aria-label={t('Close')}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <h2 id="am-title" className="am-title">{reason ? t('Ready to start {title}?', { title: reason }) : t('Welcome to DailyCards')}</h2>
        <p className="sub">{reason ? t('Log in, sign up, or continue as a Free Learner. It is free either way.') : t('Learn and apply each day. Free for everyone.')}</p>
        <AuthForm initialMode={mode} onDone={done} />
      </div>
    </div>
  );
}
