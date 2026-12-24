import { Collection } from '../db/kv.ts';
import { chapters } from './repo.ts';
import type { Question } from './types.ts';
import { fingerprint } from './validate.ts';

export const questions = new Collection<Question>('dc:questions');
export class QuestionError extends Error {}

export const approvedFor = async (chapterId: string) =>
  (await questions.all()).filter((q) => q.chapterId === chapterId && q.status === 'approved');

/** Another approved question in the same chapter that asks the same thing, if any. */
export async function findDuplicate(q: Question): Promise<Question | null> {
  const fp = fingerprint(q);
  return (await approvedFor(q.chapterId)).find((o) => o.id !== q.id && fingerprint(o) === fp) ?? null;
}

/** Saves a question after checking its chapter exists and that approving it will not create a duplicate. */
export async function saveQuestion(q: Question) {
  if (!(await chapters.get(q.chapterId))) throw new QuestionError('Unknown chapter');
  if (q.status === 'approved') {
    const d = await findDuplicate(q);
    if (d) throw new QuestionError(`Duplicate of the approved question "${d.id}"`);
  }
  await questions.put(q);
}

export async function bankStatus(chapterId: string) {
  const ch = await chapters.get(chapterId);
  const approved = (await approvedFor(chapterId)).length;
  const needed = ch?.questionCount ?? 5;
  return { approved, needed, ready: approved >= needed };
}
