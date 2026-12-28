import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyTranslation, checkFields, saveTranslation, setApproval, sourceOf, translationState, translations } from '../lib/learn/translations.ts';

const lesson = { id: 'tl-1', chapterId: 'c', title: 'What is JS?', summary: 'A language.', body: 'Intro text.\n\n```js\nconsole.log("hi");\n```\n\nMore.', order: 1, status: 'published' };
const fr = { title: 'Qu’est-ce que JS ?', summary: 'Un langage.', body: 'Texte d’intro.\n\n```js\nconsole.log("hi");\n```\n\nPlus.' };

test('a translation is used only once approved, and never when the English has changed since', async () => {
  const d = await saveTranslation('lesson', lesson, 'fr', fr, 'admin', 'ai');
  assert.equal(translationState('lesson', lesson, d), 'draft');
  assert.equal(applyTranslation('lesson', lesson, d).title, lesson.title, 'a draft is not shown');
  const a = (await setApproval(d.id, true, 'owner'))!;
  assert.equal(translationState('lesson', lesson, a), 'approved');
  const shown = applyTranslation('lesson', lesson, a);
  assert.equal(shown.title, fr.title);
  assert.equal(shown.body, fr.body);
  assert.equal(shown.order, 1, 'other fields are untouched');
  const edited = { ...lesson, body: lesson.body + '\nA new paragraph.' };
  assert.equal(translationState('lesson', edited, a), 'outdated');
  const mixed = applyTranslation('lesson', edited, a);
  assert.equal(mixed.body, edited.body, 'changed English text is shown in English');
  assert.equal(mixed.title, fr.title, 'unchanged fields stay translated');
  await setApproval(d.id, false, 'owner');
  assert.equal(applyTranslation('lesson', lesson, (await translations.get(d.id))!).title, lesson.title);
});

test('partial records (titles only) are translated field by field', async () => {
  const course = { id: 'tc-1', title: 'JavaScript Fundamentals', description: 'Learn it.', objectives: ['One', 'Two'] };
  const d = await saveTranslation('course', course, 'fr', { title: 'Bases de JavaScript', description: 'Apprenez.', objectives: ['Un', 'Deux'] }, 'admin', 'human');
  const a = (await setApproval(d.id, true, 'owner'))!;
  assert.equal(applyTranslation('course', { id: 'tc-1', title: 'JavaScript Fundamentals' }, a).title, 'Bases de JavaScript');
  assert.deepEqual(applyTranslation('course', course, a).objectives, ['Un', 'Deux']);
});

test('exercises translate steps by position and questions translate option text but keep ids and the answer', async () => {
  const ex = { id: 'te-1', title: 'Hello', instructions: 'Print it.', hints: ['Use log'], steps: [{ task: 'List files', accept: ['ls'], output: 'a b', hint: 'Try ls' }, { task: 'Go up', accept: ['cd ..'], output: '' }] };
  const src = sourceOf('exercise', ex);
  assert.deepEqual(src.stepHints, ['Try ls', '']);
  const d = await saveTranslation('exercise', ex, 'fr', { title: 'Bonjour', instructions: 'Affichez-le.', hints: ['Utilisez log'], stepTasks: ['Lister les fichiers', 'Remonter'], stepHints: ['Essayez ls', ''], stepWrong: ['', ''] }, 'a', 'ai');
  const e = applyTranslation('exercise', ex, (await setApproval(d.id, true, 'o'))!);
  assert.equal(e.steps[0].task, 'Lister les fichiers');
  assert.deepEqual(e.steps[0].accept, ['ls'], 'accepted commands are never translated');
  assert.equal(e.steps[1].hint, undefined);
  const q = { id: 'tq-1', prompt: 'Which is right?', explanation: 'Because.', options: [{ id: 'a', text: 'Yes' }, { id: 'b', text: 'No' }], correct: 'a' };
  const dq = await saveTranslation('question', q, 'fr', { prompt: 'Lequel est juste ?', explanation: 'Parce que.', options: ['Oui', 'Non'] }, 'a', 'ai');
  const fq = applyTranslation('question', q, (await setApproval(dq.id, true, 'o'))!);
  assert.deepEqual(fq.options, [{ id: 'a', text: 'Oui' }, { id: 'b', text: 'Non' }]);
  assert.equal(fq.correct, 'a');
});

test('checkFields rejects changed code, wrong shapes and empty text', () => {
  const src = sourceOf('lesson', lesson);
  assert.equal(typeof checkFields('lesson', src, fr), 'object');
  assert.match(String(checkFields('lesson', src, { ...fr, body: fr.body.replace('"hi"', '"salut"') })), /code blocks/);
  assert.match(String(checkFields('lesson', src, { ...fr, title: '' })), /title/);
  assert.match(String(checkFields('course', sourceOf('course', { id: 'x', title: 'T', objectives: ['a', 'b'] }), { title: 'T', objectives: ['a'] })), /2 entries/);
  assert.match(String(checkFields('lesson', src, null)), /Nothing/);
});
