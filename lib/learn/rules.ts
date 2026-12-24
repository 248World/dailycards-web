// Pure learning rules. No I/O, so they run identically on the server and in tests.
// The server is the only place these decide anything; the browser may only display the result.

export const PASS_MARK = 80;

/** Integer maths avoids float edge cases: 4/5 correct must pass at exactly 80%. */
export function hasPassed(correct: number, total: number, passMark = PASS_MARK): boolean {
  if (!Number.isInteger(correct) || !Number.isInteger(total) || total <= 0 || correct < 0 || correct > total) return false;
  return correct * 100 >= passMark * total;
}

export type ChapterProgress = {
  lessonsDone: number; lessonsTotal: number;
  exercisesDone: number; exercisesTotal: number;
  assessmentPassed: boolean;
};

export type ChapterState = 'locked' | 'available' | 'in_progress' | 'completed';

export const isChapterComplete = (p: ChapterProgress) =>
  p.lessonsDone >= p.lessonsTotal && p.exercisesDone >= p.exercisesTotal && p.assessmentPassed;

// Passing (or not needing) an assessment alone is not learning activity, so it does not move a chapter out of "available".
export const hasActivity = (p: ChapterProgress) => p.lessonsDone > 0 || p.exercisesDone > 0;

/**
 * States for an ordered list of chapters. A chapter unlocks only when every chapter before it is complete,
 * so a later chapter can never be reached by skipping an earlier one.
 */
export function chapterStates(chapters: ChapterProgress[]): ChapterState[] {
  const out: ChapterState[] = [];
  let unlocked = true;
  for (const p of chapters) {
    if (!unlocked) { out.push('locked'); continue; }
    if (isChapterComplete(p)) out.push('completed');
    else { out.push(hasActivity(p) ? 'in_progress' : 'available'); unlocked = false; }
  }
  return out;
}

/** Whether a given chapter index may be opened. Use this in API handlers, not just in the UI. */
export const canOpenChapter = (chapters: ChapterProgress[], index: number) =>
  index >= 0 && index < chapters.length && chapterStates(chapters)[index] !== 'locked';
