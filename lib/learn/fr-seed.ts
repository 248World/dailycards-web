import { redis } from '../redis.ts';
import { SEED_QUESTIONS } from './assess-seed.ts';
import { FR_CONTENT } from './fr-content.ts';
import { FLUTTER_CHAPTERS, FLUTTER_COURSE, FLUTTER_EXERCISES, FLUTTER_LESSONS } from './flutter-seed.ts';
import { SEED_CHAPTERS, SEED_COURSE, SEED_EXERCISES, SEED_LESSONS } from './seed.ts';
import { fingerprints, translationId, translations, type TKind, type Translation } from './translations.ts';

const FLAG = 'dc:learn:seeded-fr-v1';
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
async function run(now: Date) {
  if (redis && (await redis.get(FLAG))) return;
  const ents = seedEntities();
  for (const [key, fields] of Object.entries(FR_CONTENT)) {
    const ent = ents[key]; if (!ent) continue;
    const kind = key.split(':')[0] as TKind;
    const id = translationId(kind, String(ent.id), 'fr');
    if (await translations.get(id)) continue;
    const t: Translation = { id, kind, entityId: String(ent.id), lang: 'fr', fields, src: fingerprints(kind, ent), status: 'approved', source: 'ai', updatedAt: now.toISOString(), updatedBy: 'built-in' };
    await translations.put(t);
  }
  if (redis) await redis.set(FLAG, '1');
}
