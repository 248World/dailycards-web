import { randomBytes } from 'crypto';
import { Collection } from '../db/kv.ts';
import { courseProgress, markAssessmentPassed } from './progress.ts';
import { chapters } from './repo.ts';
import { approvedFor } from './questions.ts';
import { hasPassed, PASS_MARK } from './rules.ts';
import type { Attempt, Question } from './types.ts';
import { fingerprint } from './validate.ts';

const attemptsOf = (accountId: string) => new Collection<Attempt>(`dc:attempts:${accountId}`);
/** Anonymous record of every submitted attempt (no account id), used for admin statistics. */
const index = new Collection<{ id: string; chapterId: string; pct: number; passed: boolean; at: string }>('dc:attempt-index');
export const alerts = new Collection<{ id: string; chapterId: string; message: string; at: string }>('dc:alerts');

const OPEN_MINUTES = 120;
type Rng = () => number;

function shuffle<T>(arr: T[], rng: Rng): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/**
 * Picks n different questions. Questions the learner has seen least come first, so a retry draws fresh questions
 * whenever the bank is large enough, and repeats the fewest possible when it is not. Repeated wording is never drawn twice.
 */
export function selectQuestions(bank: Question[], seen: Record<string, number>, n: number, rng: Rng = Math.random): Question[] {
  const unique = new Map<string, Question>();
  for (const q of shuffle(bank, rng)) if (!unique.has(fingerprint(q))) unique.set(fingerprint(q), q);
  const pool = [...unique.values()].sort((a, b) => (seen[a.id] ?? 0) - (seen[b.id] ?? 0)); // stable, so the shuffle breaks ties
  return shuffle(pool.slice(0, n), rng);
}

export type ClientQuestion = { id: string; kind: Question['kind']; prompt: string; code?: string; options: { id: string; text: string }[] };
export type StartResult =
  | { ok: true; attemptId: string; number: number; passMark: number; questions: ClientQuestion[]; resumed: boolean }
  | { ok: false; error: 'no_assessment' | 'locked' | 'lessons_incomplete' | 'exercises_incomplete' | 'bank_low' };

/** `localize` shows the drawn questions in the learner's language. Which questions are drawn, and the answers, never depend on it. */
export async function startAssessment(accountId: string, chapterId: string, rng: Rng = Math.random, localize: (q: Question) => Question = (q) => q): Promise<StartResult> {
  const ch = await chapters.get(chapterId);
  if (!ch || ch.status !== 'published' || !ch.hasAssessment) return { ok: false, error: 'no_assessment' };
  const cp = await courseProgress(accountId, ch.courseId);
  const view = cp?.chapters.find((c) => c.chapter.id === chapterId);
  if (!cp || !view) return { ok: false, error: 'no_assessment' };
  if (view.state === 'locked') return { ok: false, error: 'locked' };
  if (view.progress.lessonsDone < view.progress.lessonsTotal) return { ok: false, error: 'lessons_incomplete' };
  if (view.progress.exercisesDone < view.progress.exercisesTotal) return { ok: false, error: 'exercises_incomplete' };

  const col = attemptsOf(accountId);
  const all = (await col.all()).filter((a) => a.chapterId === chapterId);
  const passMark = ch.passMark ?? PASS_MARK;
  const now = Date.now();

  // An attempt that is still open is resumed, so refreshing the page never rerolls the questions.
  const open = all.find((a) => a.status === 'in_progress');
  if (open) {
    if (now - Date.parse(open.startedAt) < OPEN_MINUTES * 60_000) return { ok: true, resumed: true, passMark, ...present(open) };
    await col.put({ ...open, status: 'expired' });
  }

  const n = ch.questionCount ?? 5;
  const bank = await approvedFor(chapterId);
  const distinct = new Set(bank.map(fingerprint)).size;
  if (distinct < n) {
    // The administrator is told the bank needs more questions. One alert per chapter, not one per learner.
    await alerts.put({ id: `bank:${chapterId}`, chapterId, at: new Date().toISOString(), message: `“${ch.title}” needs at least ${n} approved questions (it has ${distinct}).` });
    return { ok: false, error: 'bank_low' };
  }

  const seen: Record<string, number> = {};
  for (const a of all) for (const id of a.questionIds) seen[id] = (seen[id] ?? 0) + 1;
  const picked = selectQuestions(bank, seen, n, rng).map(localize);
  const attempt: Attempt = {
    id: 'a_' + randomBytes(12).toString('hex'), accountId, chapterId, courseId: ch.courseId, number: all.length + 1,
    questionIds: picked.map((q) => q.id), startedAt: new Date(now).toISOString(), status: 'in_progress',
    // true/false keeps its natural order; every other question gets its answer options shuffled per attempt
    optionOrder: Object.fromEntries(picked.map((q) => [q.id, (q.kind === 'true_false' ? q.options : shuffle(q.options, rng)).map((o) => o.id)])),
    key: Object.fromEntries(picked.map((q) => [q.id, { correct: q.correct, explanation: q.explanation, prompt: q.prompt, options: Object.fromEntries(q.options.map((o) => [o.id, o.text])) }])),
  };
  // Keep the displayed content with the attempt so it is shown exactly as it was.
  attempt.shown = Object.fromEntries(picked.map((q) => [q.id, { kind: q.kind, prompt: q.prompt, code: q.code }]));
  await col.put(attempt);
  return { ok: true, resumed: false, passMark, ...present(attempt) };
}

/** What the browser may see. Never includes the answer key or explanations. */
function present(a: Attempt) {
  const questions: ClientQuestion[] = a.questionIds.map((id) => ({
    id, kind: a.shown![id].kind, prompt: a.shown![id].prompt, ...(a.shown![id].code ? { code: a.shown![id].code } : {}),
    options: a.optionOrder[id].map((oid) => ({ id: oid, text: a.key[id].options[oid] })),
  }));
  return { attemptId: a.id, number: a.number, questions };
}

export type SubmitResult =
  | {
      ok: true; correct: number; total: number; pct: number; passed: boolean; passMark: number; seconds: number; number: number;
      review: { id: string; prompt: string; yourAnswer: string | null; correctAnswer: string; right: boolean; explanation: string }[];
      chapterCompleted: boolean; unlockedChapter: string | null; courseCompleted: boolean;
    }
  | { ok: false; error: 'not_found' | 'already_submitted' | 'expired' };

export async function submitAssessment(accountId: string, attemptId: string, answers: unknown, now = Date.now()): Promise<SubmitResult> {
  // The attempt is looked up inside this learner's own records, so another learner's attempt id simply is not found.
  const col = attemptsOf(accountId);
  const a = await col.get(String(attemptId));
  if (!a) return { ok: false, error: 'not_found' };
  if (a.status === 'submitted') return { ok: false, error: 'already_submitted' };
  if (a.status === 'expired' || now - Date.parse(a.startedAt) > OPEN_MINUTES * 60_000) return { ok: false, error: 'expired' };
  const ch = await chapters.get(a.chapterId);
  if (!ch) return { ok: false, error: 'not_found' };

  const given = answers && typeof answers === 'object' && !Array.isArray(answers) ? (answers as Record<string, unknown>) : {};
  const clean: Record<string, string | null> = {};
  let correct = 0;
  for (const qid of a.questionIds) {
    const v = given[qid];
    // Only an option that really belongs to this question counts. Anything else is treated as unanswered.
    const ans = typeof v === 'string' && a.optionOrder[qid].includes(v) ? v : null;
    clean[qid] = ans;
    if (ans !== null && ans === a.key[qid].correct) correct++;
  }
  const total = a.questionIds.length;
  const passMark = ch.passMark ?? PASS_MARK;
  const passed = hasPassed(correct, total, passMark);
  const pct = Math.round((correct / total) * 100);
  const seconds = Math.max(0, Math.round((now - Date.parse(a.startedAt)) / 1000));

  await col.put({ ...a, status: 'submitted', answers: clean, correct, total, pct, passed, submittedAt: new Date(now).toISOString(), seconds });
  await index.put({ id: a.id, chapterId: a.chapterId, pct, passed, at: new Date(now).toISOString() });
  const done = passed ? await markAssessmentPassed(accountId, a.courseId, a.chapterId, pct, a.id) : { chapterCompleted: false, unlockedChapter: null, courseCompleted: false };
  return {
    ok: true, correct, total, pct, passed, passMark, seconds, number: a.number,
    review: a.questionIds.map((id) => ({
      id, prompt: a.key[id].prompt, yourAnswer: clean[id] ? a.key[id].options[clean[id]!] : null,
      correctAnswer: a.key[id].options[a.key[id].correct], right: clean[id] === a.key[id].correct, explanation: a.key[id].explanation,
    })),
    ...done,
  };
}

/** The learner's own history for a chapter (without answer keys). */
export async function historyOf(accountId: string, chapterId: string) {
  return (await attemptsOf(accountId).all())
    .filter((a) => a.chapterId === chapterId && a.status === 'submitted')
    .sort((x, y) => x.number - y.number)
    .map((a) => ({ number: a.number, pct: a.pct!, passed: a.passed!, correct: a.correct!, total: a.total!, seconds: a.seconds!, submittedAt: a.submittedAt! }));
}

/** Every submitted attempt of one learner (no answer keys). For the admin user view. */
export async function submittedAttempts(accountId: string) {
  return (await attemptsOf(accountId).all()).filter((a) => a.status === 'submitted')
    .sort((x, y) => (y.submittedAt ?? '').localeCompare(x.submittedAt ?? ''))
    .map((a) => ({ chapterId: a.chapterId, number: a.number, pct: a.pct!, passed: a.passed!, at: a.submittedAt! }));
}

export async function deleteAttempts(accountId: string) { await attemptsOf(accountId).clear(); }

/** Admin view: per-chapter attempts, pass rate and average score, from the anonymous index. */
export async function assessmentStats() {
  const rows = await index.all();
  const by = new Map<string, { attempts: number; passes: number; sum: number }>();
  for (const r of rows) {
    const s = by.get(r.chapterId) ?? { attempts: 0, passes: 0, sum: 0 };
    s.attempts++; if (r.passed) s.passes++; s.sum += r.pct; by.set(r.chapterId, s);
  }
  return [...by.entries()].map(([chapterId, s]) => ({ chapterId, attempts: s.attempts, passRate: Math.round((s.passes / s.attempts) * 100), avgPct: Math.round(s.sum / s.attempts) }));
}

/** Test helper: wipes the in-memory statistics index. Has no effect when Redis is connected. */
export const clearAssessmentMemory = () => { index.clearMemory(); alerts.clearMemory(); };
