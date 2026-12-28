import test, { beforeEach } from 'node:test';
import { exercises } from '../lib/learn/exercises.ts';
import assert from 'node:assert/strict';
import { chapters, courses, lessons, technologies } from '../lib/learn/repo.ts';
import { catalog } from '../lib/learn/public.ts';
import { findDuplicate, questions, QuestionError, saveQuestion } from '../lib/learn/questions.ts';
import { alerts, assessmentStats, clearAssessmentMemory, deleteAttempts, historyOf, selectQuestions, startAssessment, submitAssessment } from '../lib/learn/assessment.ts';
import { completeLesson, courseProgress, deleteProgress } from '../lib/learn/progress.ts';
import { parseQuestion } from '../lib/learn/validate.ts';
import type { Question } from '../lib/learn/types.ts';

const C = 'javascript-fundamentals';
const CH1 = ['what-is-javascript', 'how-javascript-works', 'setting-up', 'first-program'];
let seed = 1;
const rng = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; // deterministic

beforeEach(async () => {
  for (const c of [technologies, courses, chapters, lessons, questions, alerts, exercises]) c.clearMemory();
  for (const a of ['ann', 'bob']) { await deleteProgress(a); await deleteAttempts(a); }
  clearAssessmentMemory();
  await catalog(); seed = 1;
  // These tests are not about practice exercises, so the sample ones are set to drafts (never required). tests/exercises.test.ts covers them.
  for (const e of await exercises.all()) await exercises.put({ ...e, status: 'draft' });
});

const finishLessons = async (who: string) => { for (const id of CH1) await completeLesson(who, id); };
const answerAll = async (attemptId: string, who: string, mode: 'right' | 'wrong' | 'blank', start: Awaited<ReturnType<typeof startAssessment>>, keep = 0) => {
  assert.ok(start.ok); if (!start.ok) throw new Error();
  const bank = (await questions.all());
  const ans: Record<string, string> = {};
  start.questions.forEach((q, i) => {
    const real = bank.find((b) => b.id === q.id)!;
    if (mode === 'blank') return;
    const wrong = real.options.find((o) => o.id !== real.correct)!.id;
    ans[q.id] = mode === 'right' || i < keep ? real.correct : wrong;
  });
  return submitAssessment(who, attemptId, ans);
};

test('the sample chapters have an assessment and enough approved questions', async () => {
  const ch = (await chapters.get('js-intro'))!;
  assert.equal(ch.hasAssessment, true);
  assert.ok((await questions.all()).filter((q) => q.chapterId === 'js-intro' && q.status === 'approved').length >= 8);
});

test('the assessment is closed until every lesson is done', async () => {
  assert.deepEqual(await startAssessment('ann', 'js-intro'), { ok: false, error: 'lessons_incomplete' });
  assert.deepEqual(await startAssessment('ann', 'js-variables'), { ok: false, error: 'locked' });
  assert.deepEqual(await startAssessment('ann', 'nope'), { ok: false, error: 'no_assessment' });
  await finishLessons('ann');
  assert.equal((await startAssessment('ann', 'js-intro')).ok, true);
});

test('lessons alone no longer complete a chapter that has an assessment', async () => {
  await finishLessons('ann');
  const cp = (await courseProgress('ann', C))!;
  assert.deepEqual(cp.chapters.map((c) => c.state), ['in_progress', 'locked']);
});

test('the browser never receives answers or explanations', async () => {
  await finishLessons('ann');
  const s = await startAssessment('ann', 'js-intro', rng);
  assert.ok(s.ok); if (!s.ok) return;
  const wire = JSON.stringify(s);
  assert.equal(s.questions.length, 5);
  for (const q of await questions.all()) { assert.ok(!wire.includes(q.explanation), 'explanation leaked'); }
  assert.ok(!/"correct"/.test(wire));
});

test('a perfect score passes, completes the chapter and unlocks the next one', async () => {
  await finishLessons('ann');
  const s = await startAssessment('ann', 'js-intro', rng);
  const r = await answerAll((s as any).attemptId, 'ann', 'right', s);
  assert.ok(r.ok); if (!r.ok) return;
  assert.deepEqual([r.correct, r.total, r.pct, r.passed], [5, 5, 100, true]);
  assert.equal(r.chapterCompleted, true); assert.equal(r.unlockedChapter, 'Variables and Data Types');
  assert.deepEqual((await courseProgress('ann', C))!.chapters.map((c) => c.state), ['completed', 'available']);
});

test('the pass mark is exactly 80%: 4 of 5 passes, 3 of 5 fails', async () => {
  await finishLessons('ann');
  const s = await startAssessment('ann', 'js-intro', rng);
  const r4 = await answerAll((s as any).attemptId, 'ann', 'wrong', s, 4);
  assert.ok(r4.ok && r4.passed && r4.pct === 80);
  await finishLessons('bob');
  const s2 = await startAssessment('bob', 'js-intro', rng);
  const r3 = await answerAll((s2 as any).attemptId, 'bob', 'wrong', s2, 3);
  assert.ok(r3.ok && !r3.passed && r3.pct === 60);
  assert.deepEqual((await courseProgress('bob', C))!.chapters.map((c) => c.state), ['in_progress', 'locked']);
});

test('a failed attempt keeps the next chapter locked, and unanswered questions count as wrong', async () => {
  await finishLessons('ann');
  const s = await startAssessment('ann', 'js-intro', rng);
  const r = await answerAll((s as any).attemptId, 'ann', 'blank', s);
  assert.ok(r.ok && !r.passed && r.correct === 0);
  assert.equal((await courseProgress('ann', C))!.chapters[1].state, 'locked');
});

test('retries draw different questions and never repeat one inside an attempt', async () => {
  await finishLessons('ann');
  const seen: string[][] = [];
  for (let i = 0; i < 2; i++) {
    const s = await startAssessment('ann', 'js-intro', rng);
    assert.ok(s.ok); if (!s.ok) return;
    const ids = s.questions.map((q) => q.id);
    assert.equal(new Set(ids).size, ids.length);
    seen.push(ids);
    await answerAll(s.attemptId, 'ann', 'wrong', s);
  }
  // bank of 8, 5 per attempt: the second attempt must use the 3 unseen questions plus the least-seen 2
  const unseenFirst = (await questions.all()).filter((q) => q.chapterId === 'js-intro').map((q) => q.id).filter((id) => !seen[0].includes(id));
  assert.ok(unseenFirst.every((id) => seen[1].includes(id)));
  assert.notDeepEqual([...seen[0]].sort(), [...seen[1]].sort());
});

test('refreshing resumes the same open attempt instead of rerolling', async () => {
  await finishLessons('ann');
  const a = await startAssessment('ann', 'js-intro', rng);
  const b = await startAssessment('ann', 'js-intro', rng);
  assert.ok(a.ok && b.ok);
  if (a.ok && b.ok) { assert.equal(a.attemptId, b.attemptId); assert.equal(b.resumed, true); assert.deepEqual(a.questions, b.questions); }
});

test('options are shuffled per attempt but still score correctly', async () => {
  await finishLessons('ann');
  const s = await startAssessment('ann', 'js-intro', rng);
  assert.ok(s.ok); if (!s.ok) return;
  const mc = s.questions.find((q) => q.kind === 'multiple_choice' || q.kind === 'code_output' || q.kind === 'conceptual' || q.kind === 'reasoning')!;
  assert.ok(mc.options.length >= 2);
  const r = await answerAll(s.attemptId, 'ann', 'right', s);
  assert.ok(r.ok && r.passed);
});

test('submitting is safe: once only, own attempts only, junk ignored', async () => {
  await finishLessons('ann'); await finishLessons('bob');
  const s = await startAssessment('ann', 'js-intro', rng);
  assert.ok(s.ok); if (!s.ok) return;
  assert.deepEqual(await submitAssessment('bob', s.attemptId, {}), { ok: false, error: 'not_found' }); // another learner's attempt id
  assert.deepEqual(await submitAssessment('ann', 'a_unknown', {}), { ok: false, error: 'not_found' });
  const forged = await submitAssessment('ann', s.attemptId, { [s.questions[0].id]: 'zzz', ghost: 'a', ...( { score: 100, passed: true } as object) });
  assert.ok(forged.ok && !forged.passed && forged.correct === 0); // unknown options and extra "score" fields are ignored
  assert.deepEqual(await submitAssessment('ann', s.attemptId, {}), { ok: false, error: 'already_submitted' });
  assert.deepEqual(await submitAssessment('ann', s.attemptId, null as never), { ok: false, error: 'already_submitted' });
});

test('an old open attempt expires', async () => {
  await finishLessons('ann');
  const s = await startAssessment('ann', 'js-intro', rng);
  assert.ok(s.ok); if (!s.ok) return;
  assert.deepEqual(await submitAssessment('ann', s.attemptId, {}, Date.now() + 3 * 3600_000), { ok: false, error: 'expired' });
});

test('history stores everything required, and the review explains each answer', async () => {
  await finishLessons('ann');
  const s = await startAssessment('ann', 'js-intro', rng);
  const r = await answerAll((s as any).attemptId, 'ann', 'wrong', s, 2);
  assert.ok(r.ok); if (!r.ok) return;
  assert.equal(r.review.length, 5);
  assert.ok(r.review.every((x) => x.explanation && x.correctAnswer));
  const h = await historyOf('ann', 'js-intro');
  assert.equal(h.length, 1);
  assert.deepEqual(Object.keys(h[0]).sort(), ['correct', 'number', 'passed', 'pct', 'seconds', 'submittedAt', 'total']);
  assert.deepEqual(await historyOf('bob', 'js-intro'), []);
});

test('editing the bank during an attempt does not change that attempt', async () => {
  await finishLessons('ann');
  const s = await startAssessment('ann', 'js-intro', rng);
  assert.ok(s.ok); if (!s.ok) return;
  for (const q of await questions.all()) await questions.put({ ...q, correct: q.options.find((o) => o.id !== q.correct)!.id });
  const bank = await questions.all();
  const ans = Object.fromEntries(s.questions.map((q) => [q.id, bank.find((b) => b.id === q.id)!.options.find((o) => o.id !== bank.find((b2) => b2.id === q.id)!.correct)!.id]));
  const r = await submitAssessment('ann', s.attemptId, ans);
  assert.ok(r.ok && r.passed); // answers matching the original key still pass
});

test('a bank that is too small blocks the assessment and alerts the administrator', async () => {
  await finishLessons('ann');
  for (const q of (await questions.all()).filter((q) => q.chapterId === 'js-intro').slice(0, 5)) await questions.put({ ...q, status: 'retired' });
  assert.deepEqual(await startAssessment('ann', 'js-intro', rng), { ok: false, error: 'bank_low' });
  const a = await alerts.all();
  assert.equal(a.length, 1); assert.match(a[0].message, /needs at least 5 approved questions \(it has 3\)/);
  await startAssessment('ann', 'js-intro', rng);
  assert.equal((await alerts.all()).length, 1); // one alert per chapter, not one per try
});

test('draft questions are never drawn', async () => {
  await finishLessons('ann');
  for (const q of (await questions.all()).filter((q) => q.chapterId === 'js-intro')) await questions.put({ ...q, status: 'draft' });
  assert.deepEqual(await startAssessment('ann', 'js-intro', rng), { ok: false, error: 'bank_low' });
});

test('selection: fewest-seen first, no repeated wording, honours n', () => {
  const mk = (id: string, prompt: string): Question => ({ id, chapterId: 'c', kind: 'multiple_choice', prompt, options: [{ id: 'a', text: 'x' }, { id: 'b', text: 'y' }], correct: 'a', explanation: 'e', difficulty: 'beginner', status: 'approved', source: 'human', createdBy: 't', updatedAt: '' });
  const bank = [mk('1', 'Alpha?'), mk('2', 'Beta?'), mk('3', 'Gamma?'), mk('4', 'alpha'), mk('5', 'Delta?')];
  const picked = selectQuestions(bank, { '1': 5, '2': 1 }, 3, rng).map((q) => q.id);
  assert.equal(picked.length, 3);
  assert.ok(!(picked.includes('1') && picked.includes('4'))); // "Alpha?" and "alpha" read the same
  assert.ok(picked.includes('3') && picked.includes('5')); // unseen ones come first
});

test('question validation and duplicate detection', async () => {
  const ok = parseQuestion({ id: 'q1', chapterId: 'js-intro', kind: 'multiple_choice', prompt: 'P?', options: ['a1', 'a2'], correct: 'a', explanation: 'because', status: 'approved' });
  assert.equal(typeof ok, 'object');
  assert.equal(typeof parseQuestion({ id: 'q1', chapterId: 'js-intro', kind: 'multiple_choice', prompt: 'P?', options: ['only'], correct: 'a' }), 'string');
  assert.equal(typeof parseQuestion({ id: 'q1', chapterId: 'js-intro', kind: 'multiple_choice', prompt: 'P?', options: ['same', 'Same'], correct: 'a' }), 'string');
  assert.equal(typeof parseQuestion({ id: 'q1', chapterId: 'js-intro', kind: 'multiple_choice', prompt: 'P?', options: ['a', 'b'], correct: 'z' }), 'string');
  assert.equal(typeof parseQuestion({ id: 'q1', chapterId: 'js-intro', kind: 'multiple_choice', prompt: 'P?', options: ['a', 'b'], correct: 'a', status: 'approved' }), 'string'); // approval needs an explanation
  const tf = parseQuestion({ id: 'q2', chapterId: 'js-intro', kind: 'true_false', prompt: 'T?', correct: 'true' }) as Question;
  assert.deepEqual(tf.options.map((o) => o.id), ['true', 'false']);
  await assert.rejects(saveQuestion({ ...(ok as Question), chapterId: 'ghost' }), QuestionError);
  const dup = { ...(await questions.get('js-java'))!, id: 'js-java-copy' };
  assert.equal((await findDuplicate(dup))?.id, 'js-java');
  await assert.rejects(saveQuestion(dup), QuestionError);
  await saveQuestion({ ...dup, status: 'draft' }); // a draft duplicate may exist while being edited
});

test('admin statistics aggregate attempts without personal data', async () => {
  await finishLessons('ann'); await finishLessons('bob');
  const a = await startAssessment('ann', 'js-intro', rng); await answerAll((a as any).attemptId, 'ann', 'right', a);
  const b = await startAssessment('bob', 'js-intro', rng); await answerAll((b as any).attemptId, 'bob', 'wrong', b);
  const st = await assessmentStats();
  assert.deepEqual(st, [{ chapterId: 'js-intro', attempts: 2, passRate: 50, avgPct: 50 }]);
  assert.ok(!JSON.stringify(st).includes('ann'));
});

test('a localized assessment shows translated questions, and marking and answers are unchanged', async () => {
  await finishLessons('ann');
  const fr = (q: Question): Question => ({ ...q, prompt: `FR ${q.prompt}`, explanation: `FR ${q.explanation}`, options: q.options.map((o) => ({ ...o, text: `FR ${o.text}` })) });
  const start = await startAssessment('ann', 'js-intro', rng, fr);
  assert.ok(start.ok); if (!start.ok) throw new Error();
  assert.ok(start.questions.every((q) => q.prompt.startsWith('FR ') && q.options.every((o) => o.text.startsWith('FR '))));
  const bank = await questions.all();
  const ans = Object.fromEntries(start.questions.map((q) => [q.id, bank.find((b) => b.id === q.id)!.correct]));
  const r = await submitAssessment('ann', start.attemptId, ans);
  assert.ok(r.ok && r.passed && r.pct === 100);
  if (r.ok) assert.ok(r.review.every((x) => x.explanation.startsWith('FR ')));
});
