import { redis } from '../redis.ts';
import { SEED_QUESTIONS } from './assess-seed.ts';
import { FR_CONTENT } from './fr-content.ts';
import { FR_PYTHON } from './fr-content-python.ts';
import { PYTHON_COURSES } from './python-courses-data.ts';
import { parseChapter, parseCourse, parseExercise, parseLesson, parseQuestion } from './validate.ts';
import { FLUTTER_CHAPTERS, FLUTTER_COURSE, FLUTTER_EXERCISES, FLUTTER_LESSONS } from './flutter-seed.ts';
import { SEED_CHAPTERS, SEED_COURSE, SEED_EXERCISES, SEED_LESSONS } from './seed.ts';
import { fingerprints, translationId, translations, type TKind, type Translation } from './translations.ts';

const FLAG = 'dc:learn:seeded-fr-v1';
const FLAG_PY = 'dc:learn:seeded-fr-python-v1';
let done: Promise<void> | null = null;

/** The English entities the French text was written for. Fingerprints come from these, so if an admin later edits the English the French for that field stops applying. */
const seedEntities = (): Record<string, Record<string, any>> => {
  const m: Record<string, Record<string, any>> = {};
  const add = (kind: TKind, list: Record<string, any>[]) => list.forEach((e) => { m[`${kind}:${e.id}`] = e; });
  add('course', [SEED_COURSE, FLUTTER_COURSE]); add('chapter', [...SEED_CHAPTERS, ...FLUTTER_CHAPTERS]);
  add('lesson', [...SEED_LESSONS, ...FLUTTER_LESSONS]); add('exercise', [...SEED_EXERCISES, ...FLUTTER_EXERCISES]); add('question', SEED_QUESTIONS());
  return m;
};

/** Adds the built-in French once. It only creates records that do not exist, so an admin's edits, drafts and withdrawals are never overwritten. */
export function ensureFrenchSeed(now = new Date()): Promise<void> {
  if (!done) done = run(now).catch((e) => { done = null; throw e; });
  return done;
}
/** The Python course entities exactly as they are stored, so the fingerprints match what the site holds. */
const pythonEntities = (): Record<string, Record<string, any>> => {
  const m: Record<string, Record<string, any>> = {};
  const ok = <T,>(r: T | string): T => { if (typeof r === 'string') throw new Error(r); return r; };
  for (const c of PYTHON_COURSES) {
    const course = ok(parseCourse(c.course)); m[`course:${course.id}`] = course;
    for (const x of c.chapters) { const e = ok(parseChapter({ ...x, courseId: course.id })); m[`chapter:${e.id}`] = e; }
    for (const x of c.lessons) { const e = ok(parseLesson(x)); m[`lesson:${e.id}`] = e; }
    for (const x of c.exercises) { const e = ok(parseExercise({ ...x, language: 'python' })); m[`exercise:${e.id}`] = e; }
    for (const x of c.questions) { const e = ok(parseQuestion({ ...x, status: 'approved' })); m[`question:${e.id}`] = e; }
  }
  return m;
};

async function seedSet(content: Record<string, Record<string, any>>, ents: Record<string, Record<string, any>>, now: Date) {
  for (const [key, fields] of Object.entries(content)) {
    const ent = ents[key]; if (!ent) continue;
    const kind = key.split(':')[0] as TKind;
    const id = translationId(kind, String(ent.id), 'fr');
    if (await translations.get(id)) continue;
    const t: Translation = { id, kind, entityId: String(ent.id), lang: 'fr', fields, src: fingerprints(kind, ent), status: 'approved', source: 'ai', updatedAt: now.toISOString(), updatedBy: 'built-in' };
    await translations.put(t);
  }
}

async function run(now: Date) {
  if (!(redis && (await redis.get(FLAG)))) {
    await seedSet(FR_CONTENT, seedEntities(), now);
    if (redis) await redis.set(FLAG, '1');
  }
  if (!(redis && (await redis.get(FLAG_PY)))) {
    await seedSet(FR_PYTHON, pythonEntities(), now);
    if (redis) await redis.set(FLAG_PY, '1');
  }
}
