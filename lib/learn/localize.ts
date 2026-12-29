import { ensureLearnSeed } from './seed.ts';
import { cache } from 'react';
import type { CourseProgress } from './progress.ts';
import { chapters } from './repo.ts';
import type { Chapter, Course, Exercise, Lesson, Question } from './types.ts';
import { applyTranslation, isTLang, translationId, translations, type TLang, type Translation } from './translations.ts';

// One read of the approved translations per request, shared by everything on the page.
const approved = cache(async (lang: TLang) => new Map((await translations.all()).filter((t) => t.lang === lang && t.status === 'approved').map((t) => [t.id, t])));

export type Localizer = {
  lang: string;
  course<T extends Partial<Course> & { id: string }>(c: T): T;
  chapter<T extends Partial<Chapter> & { id: string }>(c: T): T;
  lesson<T extends Partial<Lesson> & { id: string }>(l: T): T;
  exercise<T extends Partial<Exercise> & { id: string }>(e: T): T;
  question<T extends Partial<Question> & { id: string }>(q: T): T;
  /** A lesson page's records (lesson, chapter, course and the neighbouring lessons). */
  page<T extends { lesson: Lesson; chapter: Chapter; course: Course; prev: Lesson | null; next: Lesson | null }>(p: T): T;
  /** A whole course's progress view with every title and text translated. */
  progress(cp: CourseProgress): CourseProgress;
};

const identity: Localizer = {
  lang: 'en', course: (c) => c, chapter: (c) => c, lesson: (l) => l, exercise: (e) => e, question: (q) => q, page: (p) => p, progress: (p) => p,
};

/** English content for English (or any language without translations); approved French content, where it exists, for French. */
export async function localizerFor(lang: string): Promise<Localizer> {
  if (!isTLang(lang)) return identity;
  await ensureLearnSeed();
  const map = await approved(lang);
  const at = (kind: Parameters<typeof translationId>[0], id: string): Translation | undefined => map.get(translationId(kind, id, lang));
  const L: Localizer = {
    lang,
    course: (c) => applyTranslation('course', c, at('course', c.id)),
    chapter: (c) => applyTranslation('chapter', c, at('chapter', c.id)),
    lesson: (l) => applyTranslation('lesson', l, at('lesson', l.id)),
    exercise: (e) => applyTranslation('exercise', e, at('exercise', e.id)),
    question: (q) => applyTranslation('question', q, at('question', q.id)),
    page: (p) => ({ ...p, lesson: L.lesson(p.lesson), chapter: L.chapter(p.chapter), course: L.course(p.course), prev: p.prev && L.lesson(p.prev), next: p.next && L.lesson(p.next) }),
    progress: (cp) => ({
      ...cp,
      course: L.course(cp.course),
      chapters: cp.chapters.map((c) => ({ ...c, chapter: L.chapter(c.chapter), lessons: c.lessons.map((l) => L.lesson(l)), exercises: c.exercises.map((x) => L.exercise(x)) })),
      next: cp.next ? L.lesson(cp.next) : null,
    }),
  };
  return L;
}

/** Results that name a chapter that just unlocked carry its English title; this swaps in the reader's language where an approved translation exists. */
export async function withLocalUnlocked<T extends object>(r: T, lang: string): Promise<T> {
  const u = (r as { unlockedChapter?: string | null }).unlockedChapter;
  if (!u || !isTLang(lang)) return r;
  const L = await localizerFor(lang);
  const ch = (await chapters.all()).find((c) => c.title === u);
  return ch ? { ...r, unlockedChapter: L.chapter(ch).title } : r;
}
