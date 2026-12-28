import { cookies } from 'next/headers';
import { asLang, LANG_COOKIE, translate } from './i18n';

/** Translator for server components: reads the language cookie, same rules as the client one. */
export async function getT() {
  const lang = asLang((await cookies()).get(LANG_COOKIE)?.value);
  return { lang, t: (key: string, vars?: Record<string, string | number>) => translate(lang, key, vars) };
}
