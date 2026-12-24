import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { matchCommand, MAX_COMMAND } from '../lib/learn/terminal.ts';
import { chapters, courses, lessons, technologies } from '../lib/learn/repo.ts';
import { questions } from '../lib/learn/questions.ts';
import { exercises, forLearner } from '../lib/learn/exercises.ts';
import { catalog } from '../lib/learn/public.ts';
import { completeExercise, completeLesson, courseProgress, deleteProgress, exerciseDone, terminalAdvance, terminalStep } from '../lib/learn/progress.ts';
import { parseExercise } from '../lib/learn/validate.ts';

const C = 'flutter-mobile-basics';
const EX = 'flutter-setup-lab';
beforeEach(async () => {
  for (const c of [technologies, courses, chapters, lessons, questions, exercises]) c.clearMemory();
  for (const a of ['ann', 'bob']) await deleteProgress(a);
  await catalog();
});
const run = async (who: string, ...cmds: string[]) => { let r: any; for (const c of cmds) r = await terminalAdvance(who, EX, c); return r; };
const ALL = ['flutter doctor', 'flutter doctor --android-licenses', 'flutter doctor', 'flutter create todo_app', 'cd todo_app', 'flutter devices'];

test('matchCommand: exact words, extra spaces ignored, wildcards, nothing else', () => {
  assert.ok(matchCommand('flutter   doctor ', ['flutter doctor']));
  assert.ok(!matchCommand('Flutter doctor', ['flutter doctor']));            // case matters
  assert.ok(!matchCommand('flutter doctor -v', ['flutter doctor']));
  assert.ok(matchCommand('flutter create my_app', ['flutter create *']));
  assert.ok(!matchCommand('flutter create my app', ['flutter create *']));   // * is one word
  assert.ok(matchCommand('git commit -m "first save"', ['git commit -m **']));
  assert.ok(!matchCommand('git commit -m', ['git commit -m **']));
  assert.ok(!matchCommand('', ['x'])); assert.ok(!matchCommand('x'.repeat(MAX_COMMAND + 1), ['**']));
  assert.ok(!matchCommand('flutter doctor; rm -rf /', ['flutter doctor']));    // never "contains", always the whole line
  assert.ok(matchCommand('a.b', ['a.b'])); assert.ok(!matchCommand('axb', ['a.b'])); // regex characters are literal
});

test('the Flutter course is seeded and its terminal exercises never expose answers to learners', async () => {
  const e = (await exercises.get(EX))!;
  assert.equal(e.kind, 'terminal'); assert.ok(e.steps!.length >= 5);
  const pub = forLearner(e) as any;
  assert.ok(pub.steps.every((s: any) => Object.keys(s).every((k) => k === 'task' || k === 'hint')));
  assert.doesNotMatch(JSON.stringify(pub), /android-licenses|flutter create todo_app/);
});

test('steps must be completed in order and a wrong command does not advance', async () => {
  assert.equal((await run('ann', 'flutter create todo_app')).matched, false); // step 4 command at step 1
  assert.equal(await terminalStep('ann', EX), 0);
  const ok = await run('ann', 'flutter doctor'); assert.equal(ok.matched, true); assert.equal(ok.step, 1);
  assert.equal((await run('ann', 'flutter doctor')).matched, false);          // same command again is not step 2
  assert.equal(await terminalStep('ann', EX), 1);
});

test('finishing every step completes the exercise on the server', async () => {
  const r = await run('ann', ...ALL);
  assert.equal(r.done, true); assert.equal(await exerciseDone('ann', EX), true);
  assert.equal((await courseProgress('ann', C))!.chapters[0].exercises[0].done, true);
  assert.equal(((await terminalAdvance('ann', EX, 'flutter doctor')) as any).matched, false); // finished
});

test('a request cannot just claim a terminal exercise is done', async () => {
  assert.deepEqual(await completeExercise('ann', EX), { ok: false, error: 'not_found' });
  assert.equal(await exerciseDone('ann', EX), false);
});

test('progress is per learner, can be reset, and a reset keeps completion', async () => {
  await run('ann', 'flutter doctor'); assert.equal(await terminalStep('bob', EX), 0);
  await terminalAdvance('ann', EX, '', true); assert.equal(await terminalStep('ann', EX), 0);
  await run('ann', ...ALL); await terminalAdvance('ann', EX, '', true);
  assert.equal(await exerciseDone('ann', EX), true);
});

test('terminal exercises in a locked chapter are refused and drafts do not exist', async () => {
  assert.deepEqual(await terminalAdvance('ann', 'flutter-first-app', 'flutter pub add shared_preferences'), { ok: false, error: 'locked' });
  await exercises.put({ ...(await exercises.get(EX))!, status: 'draft' });
  assert.deepEqual(await terminalAdvance('ann', EX, 'flutter doctor'), { ok: false, error: 'not_found' });
  assert.deepEqual(await terminalAdvance('ann', 'ghost', 'x'), { ok: false, error: 'not_found' });
});

test('a required terminal exercise gates the chapter like any other', async () => {
  for (const l of ['what-is-flutter', 'install-and-doctor']) await completeLesson('ann', l);
  assert.equal((await courseProgress('ann', C))!.chapters[0].state, 'in_progress');
  await run('ann', ...ALL);
  assert.equal((await courseProgress('ann', C))!.chapters[0].state, 'completed');
});

test('parseExercise for terminal kind', () => {
  const base = { id: 'ex-t', chapterId: 'f-setup', title: 'T', kind: 'terminal', status: 'published', steps: [{ task: 'Do it', accept: ['ls'], output: 'x' }] };
  const p = parseExercise(base); assert.ok(typeof p === 'object' && p.kind === 'terminal' && p.steps!.length === 1 && p.tests.length === 0);
  assert.equal(typeof parseExercise({ ...base, steps: [] }), 'string');
  assert.equal(typeof parseExercise({ ...base, steps: [{ task: 'x', accept: [], output: '' }] }), 'string');
  assert.equal(typeof parseExercise({ ...base, steps: [{ task: '', accept: ['ls'], output: '' }] }), 'string');
  const big = parseExercise({ ...base, steps: Array.from({ length: 40 }, () => ({ task: 't', accept: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], output: 'o' })) }) as any;
  assert.equal(big.steps.length, 20); assert.equal(big.steps[0].accept.length, 5);
});
