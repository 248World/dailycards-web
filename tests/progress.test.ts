import test, { beforeEach } from 'node:test';
import { exercises } from '../lib/learn/exercises.ts';
import assert from 'node:assert/strict';
import { chapters, courses, lessons, technologies } from '../lib/learn/repo.ts';
import { questions } from '../lib/learn/questions.ts';
import { catalog } from '../lib/learn/public.ts';
import { completeLesson, continueLearning, courseProgress, deleteProgress, lessonAccess } from '../lib/learn/progress.ts';

const C = 'javascript-fundamentals';
const CH1 = ['what-is-javascript', 'how-javascript-works', 'setting-up', 'first-program'];
const CH2 = ['variables', 'let-const-var', 'data-types', 'type-conversion'];

beforeEach(async () => { for (const c of [technologies, courses, chapters, lessons, questions, exercises]) c.clearMemory(); for (const a of ['ann', 'bob']) await deleteProgress(a); await catalog();
  // These tests are not about practice exercises, so the sample ones are set to drafts (never required). tests/exercises.test.ts covers them.
  for (const e of await exercises.all()) await exercises.put({ ...e, status: 'draft' });
  // These tests are about lessons and unlocking, so the sample assessments are switched off here. tests/assessment.test.ts covers them.
  for (const id of ['js-intro', 'js-variables']) await chapters.put({ ...(await chapters.get(id))!, hasAssessment: false });
});

const states = async (who: string | null) => (await courseProgress(who, C))!.chapters.map((c) => c.state);

test('a new learner and a visitor with no session can only open the first chapter', async () => {
  assert.deepEqual(await states('ann'), ['available', 'locked']);
  assert.deepEqual(await states(null), ['available', 'locked']);
  assert.equal(await lessonAccess(null, C, 'what-is-javascript'), 'open');
  assert.equal(await lessonAccess(null, C, 'variables'), 'locked');
  assert.equal(await lessonAccess('ann', C, 'nope'), 'missing');
});

test('completing a lesson in a locked chapter is refused and nothing is saved', async () => {
  const r = await completeLesson('ann', 'variables');
  assert.deepEqual(r, { ok: false, error: 'locked' });
  assert.equal((await courseProgress('ann', C))!.lessonsDone, 0);
});

test('unknown and draft lessons cannot be completed', async () => {
  assert.deepEqual(await completeLesson('ann', 'ghost'), { ok: false, error: 'not_found' });
  await lessons.put({ ...(await lessons.get('setting-up'))!, status: 'draft' });
  assert.deepEqual(await completeLesson('ann', 'setting-up'), { ok: false, error: 'not_found' });
});

test('finishing every lesson of chapter 1 completes it and unlocks chapter 2', async () => {
  for (const id of CH1.slice(0, 3)) await completeLesson('ann', id);
  assert.deepEqual(await states('ann'), ['in_progress', 'locked']);
  assert.equal(await lessonAccess('ann', C, 'variables'), 'locked');
  const last = await completeLesson('ann', CH1[3]);
  assert.ok(last.ok); if (!last.ok) return;
  assert.equal(last.chapterCompleted, true);
  assert.equal(last.unlockedChapter, 'Variables and Data Types');
  assert.equal(last.nextLessonId, 'variables');
  assert.deepEqual(await states('ann'), ['completed', 'available']);
  assert.equal(await lessonAccess('ann', C, 'variables'), 'open');
});

test('completing the same lesson twice counts once', async () => {
  await completeLesson('ann', 'what-is-javascript');
  await completeLesson('ann', 'what-is-javascript');
  await Promise.all([completeLesson('ann', 'setting-up'), completeLesson('ann', 'setting-up')]);
  assert.equal((await courseProgress('ann', C))!.lessonsDone, 2);
});

test('finishing the whole course marks it completed and there is nothing left to continue', async () => {
  for (const id of [...CH1, ...CH2]) assert.ok((await completeLesson('ann', id)).ok);
  const cp = (await courseProgress('ann', C))!;
  assert.equal(cp.completed, true); assert.equal(cp.next, null); assert.equal(cp.lessonsDone, 8);
  const list = await continueLearning('ann');
  assert.equal(list[0].completed, true); assert.equal(list[0].nextLessonId, null);
});

test('learners are isolated from each other', async () => {
  await completeLesson('ann', 'what-is-javascript');
  assert.equal((await courseProgress('bob', C))!.lessonsDone, 0);
  assert.deepEqual(await continueLearning('bob'), []);
  assert.equal((await continueLearning('ann')).length, 1);
});

test('"continue" points at the first unfinished lesson of the open chapter', async () => {
  await completeLesson('ann', 'what-is-javascript');
  await completeLesson('ann', 'setting-up'); // skipping one inside an open chapter is allowed
  assert.equal((await courseProgress('ann', C))!.next?.id, 'how-javascript-works');
  const c = await continueLearning('ann');
  assert.deepEqual([c[0].done, c[0].total, c[0].nextLessonId], [2, 8, 'how-javascript-works']);
});

test('a completed chapter stays completed when a lesson is added to it later', async () => {
  for (const id of CH1) await completeLesson('ann', id);
  await lessons.put({ id: 'bonus', chapterId: 'js-intro', title: 'Bonus', order: 99, status: 'published', body: 'x' });
  assert.deepEqual(await states('ann'), ['completed', 'available']);
  assert.deepEqual(await states('bob'), ['available', 'locked']); // new learners still start from the top
});

test('hiding a chapter or unpublishing a lesson is handled without locking learners out', async () => {
  // an empty published chapter is skipped, not a roadblock
  await chapters.put({ ...(await chapters.get('js-intro'))!, id: 'empty', order: 0, title: 'Empty', requiredExercises: [] });
  assert.deepEqual(await states('ann'), ['available', 'locked']);
  // unpublishing one lesson means it no longer has to be completed
  await lessons.put({ ...(await lessons.get('first-program'))!, status: 'draft' });
  for (const id of CH1.slice(0, 3)) await completeLesson('ann', id);
  assert.deepEqual(await states('ann'), ['completed', 'available']);
});

test('a chapter with a required exercise cannot complete from lessons alone', async () => {
  await exercises.put({ ...(await exercises.get('hello-world'))!, status: 'published' });
  for (const id of CH1) await completeLesson('ann', id);
  assert.deepEqual(await states('ann'), ['in_progress', 'locked']);
});

test('a chapter with an assessment cannot complete until it is passed', async () => {
  await chapters.put({ ...(await chapters.get('js-intro'))!, hasAssessment: true });
  for (const id of CH1) await completeLesson('ann', id);
  assert.deepEqual(await states('ann'), ['in_progress', 'locked']);
});

test('deleting progress resets the learner', async () => {
  await completeLesson('ann', 'what-is-javascript');
  await deleteProgress('ann');
  assert.equal((await courseProgress('ann', C))!.lessonsDone, 0);
});
