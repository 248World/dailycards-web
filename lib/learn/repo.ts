import { Collection } from '../db/kv.ts';
import type { Chapter, Course, Lesson, Technology } from './types.ts';

export const technologies = new Collection<Technology>('dc:technologies');
export const courses = new Collection<Course>('dc:courses');
export const chapters = new Collection<Chapter>('dc:chapters');
export const lessons = new Collection<Lesson>('dc:lessons');

const byOrder = <T extends { order: number; id: string }>(a: T, b: T) => a.order - b.order || a.id.localeCompare(b.id);

export class IntegrityError extends Error {}

/** Create or update a course. Its technology must exist. */
export async function saveCourse(c: Course) {
  if (!(await technologies.get(c.techId))) throw new IntegrityError('Unknown technology');
  await courses.put(c);
}

/** Create or update a chapter. Its course must exist. */
export async function saveChapter(ch: Chapter) {
  if (!(await courses.get(ch.courseId))) throw new IntegrityError('Unknown course');
  await chapters.put(ch);
}

/** Create or update a lesson. Its chapter must exist. */
export async function saveLesson(l: Lesson) {
  if (!(await chapters.get(l.chapterId))) throw new IntegrityError('Unknown chapter');
  await lessons.put(l);
}

export async function chaptersOf(courseId: string, publishedOnly = true) {
  return (await chapters.all()).filter((c) => c.courseId === courseId && (!publishedOnly || c.status === 'published')).sort(byOrder);
}

export async function lessonsOf(chapterId: string, publishedOnly = true) {
  return (await lessons.all()).filter((l) => l.chapterId === chapterId && (!publishedOnly || l.status === 'published')).sort(byOrder);
}

/** Refuse to delete a parent that still has children, so content is never orphaned silently. */
export async function deleteCourse(id: string) {
  if ((await chaptersOf(id, false)).length) throw new IntegrityError('Course still has chapters');
  await courses.del(id);
}
export async function deleteChapter(id: string) {
  if ((await lessonsOf(id, false)).length) throw new IntegrityError('Chapter still has lessons');
  await chapters.del(id);
}

/** Move items into the given id order. Ids outside the list are left alone; unknown ids are rejected. */
export async function reorderChapters(courseId: string, orderedIds: string[]) {
  const mine = await chaptersOf(courseId, false);
  const known = new Set(mine.map((c) => c.id));
  if (orderedIds.length !== new Set(orderedIds).size || orderedIds.some((id) => !known.has(id))) throw new IntegrityError('Invalid order');
  await Promise.all(orderedIds.map((id, i) => chapters.put({ ...mine.find((c) => c.id === id)!, order: i + 1 })));
}
