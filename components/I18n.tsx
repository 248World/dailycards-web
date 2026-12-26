'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { asLang, LANG_COOKIE, translate, type Lang } from '@/lib/i18n';

type Ctx = { lang: Lang; t: (key: string, vars?: Record<string, string | number>) => string; setLang: (l: Lang) => void };
const I18nContext = createContext<Ctx>({ lang: 'en', t: (k, v) => translate('en', k, v), setLang: () => {} });

export function I18nProvider({ lang: initial, children }: { lang: Lang; children: React.ReactNode }) {
  const [lang, set] = useState<Lang>(initial);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((l: Lang) => {
    const next = asLang(l);
    // A preference cookie (language only), kept for a year so the server can render the right language on the next visit.
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
    set(next);
  }, []);
  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (k, v) => translate(lang, k, v) }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useT = () => useContext(I18nContext);
