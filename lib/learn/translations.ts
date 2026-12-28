// Translations of course content. The English content is never changed: a translation is a separate record that is laid over it
// when a learner reads in that language, and only when it has been approved by an admin and the English text it was made from
// has not changed since. Anything missing, unapproved or out of date simply shows in English, so nothing is ever blank or wrong.
import { createHash } from 'node:crypto';
import { Collection } from '../db/kv.ts';

export const TRANSLATION_LANGS = ['fr'] as const;
export type TLang = (typeof TRANSLATION_LANGS)[number];
export const isTLang = (x: unknown): x is TLang => TRANSLATION_LANGS.includes(x as TLang);

export type TKind = 'course' | 'chapter' | 'lesson' | 'exercise' | 'question';
export const TKINDS: TKind[] = ['course', 'chapter', 'lesson', 'exercise', 'question'];
export type Val = string | string[];

export type Translation = {
  id: string; kind: TKind; entityId: string; lang: TLang;
  /** The translated fields, same names and shapes as `sourceOf` returns. */
  fields: Record<string, Val>;
  /** Fingerprint of each English field at the time it was translated. A field is used only while it still matches. */
  src: Record<string, string>;
  status: 'draft' | 'approved';
  source: 'ai' | 'human';
  updatedAt: string; updatedBy: string; reviewedBy?: string;
};

export const translations = new Collection<Translation>('dc:translations');
export const translationId = (kind: TKind, entityId: string, lang: TLang = 'fr') => `${kind}:${entityId}:${lang}`;

const MAX = { short: 300, long: 60_000, item: 600 };
const fp = (v: Val) => createHash('sha1').update(JSON.stringify(v)).digest('hex').slice(0, 16);
const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v : undefined);
const arr = (v: unknown) => (Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string') ? (v as string[]) : undefined);

/** The English text of an item that can be translated. Fields the item does not have (for example a partial record) are left out. */
export function sourceOf(kind: TKind, e: Record<string, any>): Record<string, Val> {
  const out: Record<string, Val> = {};
  const put = (k: string, v: Val | undefined) => { if (v !== undefined) out[k] = v; };
  switch (kind) {
    case 'course': case 'chapter':
      put('title', str(e.title)); put('description', str(e.description)); put('objectives', arr(e.objectives)); break;
    case 'lesson':
      put('title', str(e.title)); put('summary', str(e.summary)); put('body', str(e.body)); break;
    case 'exercise': {
      put('title', str(e.title)); put('instructions', str(e.instructions)); put('hints', arr(e.hints));
      if (Array.isArray(e.steps) && e.steps.length) {
        put('stepTasks', e.steps.map((s: any) => String(s?.task ?? '')));
        put('stepHints', e.steps.map((s: any) => String(s?.hint ?? '')));
        put('stepWrong', e.steps.map((s: any) => String(s?.wrong ?? '')));
      }
      break;
    }
    case 'question':
      put('prompt', str(e.prompt)); put('explanation', str(e.explanation));
      if (Array.isArray(e.options) && e.options.length) put('options', e.options.map((o: any) => String(o?.text ?? '')));
      break;
  }
  return out;
}

/** The fields of the English item that are worth translating right now, with their fingerprints. */
export const fingerprints = (kind: TKind, e: Record<string, any>) => Object.fromEntries(Object.entries(sourceOf(kind, e)).map(([k, v]) => [k, fp(v)]));

/** Lays an approved translation over an English item. Only fields whose English text is unchanged are used. */
export function applyTranslation<T extends Record<string, any>>(kind: TKind, e: T, t: Translation | undefined): T {
  if (!t || t.status !== 'approved') return e;
  const now = sourceOf(kind, e);
  const ok = (f: string): Val | undefined => {
    const v = t.fields[f];
    if (v === undefined || now[f] === undefined || t.src[f] !== fp(now[f])) return undefined;
    if (Array.isArray(now[f]) && (!Array.isArray(v) || v.length !== (now[f] as string[]).length)) return undefined;
    if (!Array.isArray(now[f]) && typeof v !== 'string') return undefined;
    return v;
  };
  const text = (f: string): string | undefined => { const v = ok(f); return typeof v === 'string' && v.trim() ? v : undefined; };
  const list = (f: string): string[] | undefined => { const v = ok(f); return Array.isArray(v) ? v : undefined; };
  const out: Record<string, any> = { ...e };
  const set = (k: string, v: unknown) => { if (v !== undefined) out[k] = v; };
  switch (kind) {
    case 'course': case 'chapter': set('title', text('title')); set('description', text('description')); set('objectives', list('objectives')); break;
    case 'lesson': set('title', text('title')); set('summary', text('summary')); set('body', text('body')); break;
    case 'exercise': {
      set('title', text('title')); set('instructions', text('instructions')); set('hints', list('hints'));
      const tasks = list('stepTasks'), hints = list('stepHints'), wrong = list('stepWrong');
      if (Array.isArray(e.steps)) out.steps = e.steps.map((s: any, i: number) => ({ ...s, ...(tasks?.[i]?.trim() ? { task: tasks[i] } : {}), ...(hints?.[i]?.trim() ? { hint: hints[i] } : {}), ...(wrong?.[i]?.trim() ? { wrong: wrong[i] } : {}) }));
      break;
    }
    case 'question': {
      set('prompt', text('prompt')); set('explanation', text('explanation'));
      const opts = list('options');
      if (opts && Array.isArray(e.options)) out.options = e.options.map((o: any, i: number) => ({ ...o, text: opts[i]?.trim() ? opts[i] : o.text }));
      break;
    }
  }
  return out as T;
}

/** Where a translation stands against the current English: nothing yet, a draft, approved, or out of date (the English changed). */
export function translationState(kind: TKind, e: Record<string, any>, t: Translation | undefined): 'missing' | 'draft' | 'approved' | 'outdated' {
  if (!t) return 'missing';
  const now = fingerprints(kind, e);
  const stale = Object.keys(now).some((f) => t.fields[f] === undefined || t.src[f] !== now[f]);
  return stale ? 'outdated' : t.status;
}

/** Checks a translation (from the AI or an editor) has the same shape as its English source, so it can never break a page. */
export function checkFields(kind: TKind, source: Record<string, Val>, fields: unknown): string | Record<string, Val> {
  if (!fields || typeof fields !== 'object') return 'Nothing to save.';
  const f = fields as Record<string, unknown>;
  const out: Record<string, Val> = {};
  for (const [k, sv] of Object.entries(source)) {
    const v = f[k];
    if (Array.isArray(sv)) {
      if (!Array.isArray(v) || v.length !== sv.length || v.some((x) => typeof x !== 'string' || x.length > MAX.item * 10)) return `“${k}” must have ${sv.length} entries.`;
      // Entries that are empty in English (for example a step with no hint) stay empty.
      out[k] = v.map((x, i) => (sv[i].trim() ? String(x).trim() : ''));
      if (out[k].some((x, i) => sv[i].trim() && !x)) return `“${k}” has an empty entry.`;
    } else {
      if (typeof v !== 'string' || !v.trim()) return `“${k}” is missing.`;
      if (v.length > (k === 'body' || k === 'instructions' ? MAX.long : MAX.item * 4)) return `“${k}” is too long.`;
      out[k] = v.trim();
    }
  }
  const code = (s: string) => [...s.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((m) => m[1]);
  for (const k of ['body', 'instructions']) {
    const s = source[k], t = out[k];
    if (typeof s === 'string' && typeof t === 'string') {
      // Code is never translated: the same code blocks, in the same order, must come back unchanged.
      if (JSON.stringify(code(s)) !== JSON.stringify(code(t))) return `The code blocks in “${k}” were changed. Code must stay exactly as it is.`;
    }
  }
  return out;
}

export async function saveTranslation(
  kind: TKind, entity: Record<string, any>, lang: TLang, fields: Record<string, Val>, by: string, source: 'ai' | 'human', now = new Date(),
): Promise<Translation> {
  const t: Translation = {
    id: translationId(kind, String(entity.id), lang), kind, entityId: String(entity.id), lang, fields, src: fingerprints(kind, entity),
    status: 'draft', source, updatedAt: now.toISOString(), updatedBy: by,
  };
  await translations.put(t);
  return t;
}

export async function setApproval(id: string, approved: boolean, by: string): Promise<Translation | null> {
  const t = await translations.get(id);
  if (!t) return null;
  const next: Translation = approved ? { ...t, status: 'approved', reviewedBy: by } : { ...t, status: 'draft', reviewedBy: undefined };
  await translations.put(next);
  return next;
}
