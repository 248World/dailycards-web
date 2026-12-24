import { Collection } from '../db/kv.ts';
import { chapters } from './repo.ts';
import type { Exercise } from './types.ts';

export const exercises = new Collection<Exercise>('dc:exercises');

const byOrder = (a: Exercise, b: Exercise) => a.order - b.order || a.id.localeCompare(b.id);

export class ExerciseError extends Error {}

export async function saveExercise(e: Exercise) {
  if (!(await chapters.get(e.chapterId))) throw new ExerciseError('Unknown chapter');
  await exercises.put(e);
}

export async function exercisesOf(chapterId: string, publishedOnly = true) {
  return (await exercises.all()).filter((e) => e.chapterId === chapterId && (!publishedOnly || e.status === 'published')).sort(byOrder);
}

/** What a learner's browser may receive. The solution is deliberately left out. */
export function forLearner({ solution: _s, ...rest }: Exercise) {
  // A terminal exercise is checked on the server, so the accepted commands and outputs never reach the browser.
  if (rest.kind === 'terminal') return { ...rest, tests: [], steps: (rest.steps ?? []).map((t) => ({ task: t.task, ...(t.hint ? { hint: t.hint } : {}) })) };
  return rest;
}
