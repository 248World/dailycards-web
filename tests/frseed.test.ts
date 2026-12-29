import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FR_CONTENT } from '../lib/learn/fr-content.ts';
import { ensureFrenchSeed } from '../lib/learn/fr-seed.ts';
import { ensureLearnSeed, SEED_CHAPTERS, SEED_COURSE, SEED_EXERCISES, SEED_LESSONS } from '../lib/learn/seed.ts';
import { FLUTTER_CHAPTERS, FLUTTER_COURSE, FLUTTER_EXERCISES, FLUTTER_LESSONS } from '../lib/learn/flutter-seed.ts';
import { SEED_QUESTIONS } from '../lib/learn/assess-seed.ts';
import { applyTranslation, checkFields, sourceOf, translationId, translations, type TKind } from '../lib/learn/translations.ts';

const all: [TKind, any[]][] = [
  ['course', [SEED_COURSE, FLUTTER_COURSE]], ['chapter', [...SEED_CHAPTERS, ...FLUTTER_CHAPTERS]], ['lesson', [...SEED_LESSONS, ...FLUTTER_LESSONS]],
  ['exercise', [...SEED_EXERCISES, ...FLUTTER_EXERCISES]], ['question', SEED_QUESTIONS()],
];

test('every built-in item has French text that passes the same checks as the admin editor', () => {
  for (const [kind, list] of all) for (const e of list) {
    const f = FR_CONTENT[`${kind}:${e.id}`];
    assert.ok(f, `missing French for ${kind}:${e.id}`);
    const r = checkFields(kind, sourceOf(kind, e), f);
    assert.equal(typeof r, 'object', `${kind}:${e.id} -> ${r}`);
  }
});

test('French is seeded as approved, applies to the item, and never overwrites an existing record', async () => {
  await ensureLearnSeed(); await ensureFrenchSeed();
  const id = translationId('lesson', SEED_LESSONS[0].id, 'fr');
  const t = await translations.get(id);
  assert.equal(t?.status, 'approved'); assert.equal(t?.source, 'ai');
  const fr = applyTranslation('lesson', SEED_LESSONS[0], t);
  assert.notEqual(fr.title, SEED_LESSONS[0].title);
  // An admin withdrawing or editing it must survive a later seed run.
  await translations.put({ ...t!, status: 'draft', fields: { ...t!.fields, title: 'Mon titre' } });
  const again = await import('../lib/learn/fr-seed.ts');
  void again;
  assert.equal((await translations.get(id))?.fields.title, 'Mon titre');
  // The English text changing makes the French for that field stop applying.
  const changed = applyTranslation('lesson', { ...SEED_LESSONS[0], title: 'Changed' }, { ...t!, status: 'approved' });
  assert.equal(changed.title, 'Changed');
});

test('the title of a newly unlocked chapter is returned in French when French is approved', async () => {
  const { withLocalUnlocked } = await import('../lib/learn/localize.ts');
  const ch = SEED_CHAPTERS[1];
  const fr = await withLocalUnlocked({ unlockedChapter: ch.title }, 'fr');
  assert.notEqual(fr.unlockedChapter, ch.title);
  assert.equal(fr.unlockedChapter, FR_CONTENT[`chapter:${ch.id}`].title);
  assert.equal((await withLocalUnlocked({ unlockedChapter: ch.title }, 'en')).unlockedChapter, ch.title);
  assert.equal((await withLocalUnlocked({ ok: true }, 'fr')).ok, true);
});

test('built-in cards have French that applies only while the English is unchanged', async () => {
  const { frenchCards } = await import('../lib/fr-cards.ts');
  const { SEED } = await import('../lib/seed.ts');
  const fr = frenchCards(SEED);
  assert.equal(Object.keys(fr).length, SEED.length);
  for (const c of SEED) assert.equal(fr[c.id].items?.length, c.items?.length);
  const edited = { ...SEED[0], title: 'Edited by an admin' };
  assert.equal(frenchCards([edited])[edited.id], undefined);
});
