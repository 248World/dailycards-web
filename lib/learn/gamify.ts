// Pure rules for XP, levels, streaks and achievements. No I/O.
//
// Nothing here is stored as a running total. Everything is derived from the learner's progress records,
// which are written once, on the server, and never from a number the browser sends. So XP cannot be double-counted,
// cannot drift out of sync, is deleted with the account, and a re-run always gives the same answer.
import { streakOf } from '../streak.ts';

export type Rec = { id: string; at: string; pct?: number; engaged?: boolean };

export const XP = { lesson: 10, exercise: 10, assessment: 50, perfect: 25, chapter: 25, course: 100 } as const;

/** Level n starts at 100 * (n-1)^2 XP: 0, 100, 400, 900, ... */
export function levelOf(xp: number) {
  const level = Math.floor(Math.sqrt(Math.max(0, xp) / 100)) + 1;
  const from = 100 * (level - 1) ** 2, to = 100 * level ** 2;
  return { level, from, to, into: xp - from, span: to - from };
}

// A lesson completed without having been open for a plausible reading time earns progress but no XP and no streak credit.
const counts = (r: Rec) => r.engaged !== false;

const utcDay = (iso: string) => iso.slice(0, 10);

export type Achievement = { id: string; title: string; description: string; earned: boolean; at: string | null };

/** XP from records alone. With `since` (ISO time) only records made at or after it count; the course bonus has no timestamp, so it is all-time only. */
export function xpFrom(recs: Rec[], completedCourses = 0, since?: string): number {
  const inWin = (r: Rec) => !since || r.at >= since;
  const lessons = recs.filter((r) => r.id.startsWith('l:') && counts(r) && inWin(r));
  const exs = recs.filter((r) => r.id.startsWith('e:') && inWin(r));
  const passes = recs.filter((r) => r.id.startsWith('a:') && inWin(r));
  const chaps = recs.filter((r) => r.id.startsWith('c:') && inWin(r));
  return lessons.length * XP.lesson + exs.length * XP.exercise
    + passes.reduce((n, r) => n + XP.assessment + ((r.pct ?? 0) >= 100 ? XP.perfect : 0), 0)
    + chaps.length * XP.chapter + (since ? 0 : completedCourses * XP.course);
}

export function computeStats(recs: Rec[], completedCourses: number, now = new Date()) {
  const lessons = recs.filter((r) => r.id.startsWith('l:'));
  const exs = recs.filter((r) => r.id.startsWith('e:'));
  const passes = recs.filter((r) => r.id.startsWith('a:'));
  const chaps = recs.filter((r) => r.id.startsWith('c:'));
  const goodLessons = lessons.filter(counts);

  const xp = xpFrom(recs, completedCourses);

  const days = [...goodLessons, ...exs, ...passes].map((r) => utcDay(r.at));
  const today = now.toISOString().slice(0, 10);
  const s = streakOf(days, today);

  const first = (rs: Rec[]) => (rs.length ? rs.map((r) => r.at).sort()[0] : null);
  const A = (id: string, title: string, description: string, earned: boolean, at: string | null = null): Achievement => ({ id, title, description, earned, at: earned ? at : null });
  const perfect = passes.filter((r) => (r.pct ?? 0) >= 100);
  const achievements: Achievement[] = [
    A('first-lesson', 'First step', 'Complete your first lesson.', goodLessons.length > 0, first(goodLessons)),
    A('first-code', 'Hello, code', 'Pass your first coding exercise.', exs.length > 0, first(exs)),
    A('first-pass', 'Assessed', 'Pass a chapter assessment.', passes.length > 0, first(passes)),
    A('perfect', 'Perfect score', 'Score 100% on an assessment.', perfect.length > 0, first(perfect)),
    A('chapter', 'Chapter done', 'Complete a whole chapter.', chaps.length > 0, first(chaps)),
    A('course', 'Course complete', 'Complete a whole course.', completedCourses > 0),
    A('ten-lessons', 'Getting serious', 'Complete 10 lessons.', goodLessons.length >= 10),
    A('streak-3', 'Three in a row', 'Learn on 3 days in a row.', s.best >= 3),
    A('streak-7', 'A full week', 'Learn on 7 days in a row.', s.best >= 7),
    A('streak-30', 'A month of learning', 'Learn on 30 days in a row.', s.best >= 30),
  ];
  return { xp, ...levelOf(xp), streak: { current: s.current, best: s.best, activeToday: s.doneToday, activeDays: s.totalDays }, achievements };
}
