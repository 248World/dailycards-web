import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { chapters, courses, lessons, technologies } from '../lib/learn/repo.ts';
import { questions } from '../lib/learn/questions.ts';
import { exercises, forLearner, saveExercise } from '../lib/learn/exercises.ts';
import { catalog } from '../lib/learn/public.ts';
import { completeExercise, completeLesson, courseProgress, deleteProgress, exerciseDone } from '../lib/learn/progress.ts';
import { parseExercise } from '../lib/learn/validate.ts';
import { SANDBOX_HTML } from '../lib/learn/sandbox.ts';

const C = 'javascript-fundamentals';
const CH1 = ['what-is-javascript', 'how-javascript-works', 'setting-up', 'first-program'];

beforeEach(async () => {
  for (const c of [technologies, courses, chapters, lessons, questions, exercises]) c.clearMemory();
  for (const a of ['ann', 'bob']) await deleteProgress(a);
  await catalog();
  for (const id of ['js-intro', 'js-variables']) await chapters.put({ ...(await chapters.get(id))!, hasAssessment: false });
});

const view = async (who: string) => (await courseProgress(who, C))!.chapters;

test('seed exercises exist and the solution never goes to the learner view', async () => {
  const ex = (await exercises.get('hello-world'))!;
  assert.ok(ex.solution.length > 0);
  assert.equal('solution' in forLearner(ex), false);
});

test('a required exercise blocks chapter completion until it is done', async () => {
  for (const l of CH1) await completeLesson('ann', l);
  let ch = (await view('ann'))[0];
  assert.deepEqual([ch.progress.exercisesDone, ch.progress.exercisesTotal, ch.state], [0, 1, 'in_progress']);
  assert.equal((await view('ann'))[1].state, 'locked');
  const r = await completeExercise('ann', 'hello-world');
  assert.ok(r.ok); if (!r.ok) return;
  assert.equal(r.chapterCompleted, true);
  assert.equal(r.unlockedChapter, 'Variables and Data Types');
  ch = (await view('ann'))[0];
  assert.equal(ch.state, 'completed');
});

test('completing an exercise twice changes nothing', async () => {
  await completeExercise('ann', 'hello-world');
  const first = (await view('ann'))[0].progress;
  await completeExercise('ann', 'hello-world');
  assert.deepEqual((await view('ann'))[0].progress, first);
  assert.equal(await exerciseDone('ann', 'hello-world'), true);
  assert.equal(await exerciseDone('bob', 'hello-world'), false);
});

test('exercises in a locked chapter, unknown ids and drafts are refused', async () => {
  assert.deepEqual(await completeExercise('ann', 'declare-variables'), { ok: false, error: 'locked' });
  assert.deepEqual(await completeExercise('ann', 'ghost'), { ok: false, error: 'not_found' });
  await exercises.put({ ...(await exercises.get('hello-world'))!, status: 'draft' });
  assert.deepEqual(await completeExercise('ann', 'hello-world'), { ok: false, error: 'not_found' });
  assert.equal(await exerciseDone('ann', 'hello-world'), false);
});

test('optional exercises never block a chapter', async () => {
  for (const l of CH1) await completeLesson('ann', l);
  await completeExercise('ann', 'hello-world');
  for (const l of ['variables', 'let-const-var', 'data-types', 'type-conversion']) await completeLesson('ann', l);
  assert.equal((await view('ann'))[1].state, 'in_progress'); // required exercise still open
  await completeExercise('ann', 'declare-variables');
  const ch2 = (await view('ann'))[1];
  assert.equal(ch2.state, 'completed');
  assert.equal(ch2.exercises.find((e) => e.id === 'convert-to-number')!.done, false);
});

test('progress is per learner', async () => {
  await completeExercise('ann', 'hello-world');
  assert.equal((await view('bob'))[0].exercises[0].done, false);
});

test('a draft exercise does not count as required', async () => {
  await exercises.put({ ...(await exercises.get('hello-world'))!, status: 'draft' });
  assert.equal((await view('ann'))[0].progress.exercisesTotal, 0);
});

test('saving an exercise needs a real chapter', async () => {
  const ex = (await exercises.get('hello-world'))!;
  await assert.rejects(() => saveExercise({ ...ex, id: 'orphan', chapterId: 'nope' }));
});

test('parseExercise validates and caps input', () => {
  const ok = { id: 'ex-one', chapterId: 'js-intro', title: 'T', tests: [{ name: 'a', check: 'assert(true)' }], status: 'published' };
  const p = parseExercise(ok); assert.equal(typeof p, 'object');
  assert.equal(typeof parseExercise({ ...ok, tests: [] }), 'string'); // cannot publish without tests
  assert.equal(typeof parseExercise({ ...ok, tests: [{ name: 'a', check: '' }] }), 'string');
  assert.equal(typeof parseExercise({ ...ok, id: 'Bad Id' }), 'string');
  const big = parseExercise({ ...ok, starter: 'x'.repeat(9000), tests: Array.from({ length: 30 }, () => ({ name: 'n', check: 'c' })) });
  assert.ok(typeof big === 'object' && big.starter.length === 4000 && big.tests.length === 12);
});

test('the sandbox page is locked down', () => {
  assert.match(SANDBOX_HTML, /default-src 'none'/);
  assert.match(SANDBOX_HTML, /e\.source !== parent/);
  assert.doesNotMatch(SANDBOX_HTML, /allow-same-origin/);
});

test('python exercises keep their language, and anything else is treated as javascript', () => {
  const base = { id: 'py-x', chapterId: 'c1', title: 'T', instructions: 'Do it', starter: 'x = 1', solution: 'x = 2', tests: [{ name: 'n', check: 'assert x == 2' }], status: 'draft' };
  const py = parseExercise({ ...base, language: 'python' });
  const other = parseExercise({ ...base, language: 'ruby' });
  assert.ok('value' in py ? py.value.language === 'python' : (py as any).language === 'python');
  assert.ok('value' in other ? other.value.language === 'javascript' : (other as any).language === 'javascript');
});
