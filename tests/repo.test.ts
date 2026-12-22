import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { chapters, chaptersOf, courses, deleteChapter, deleteCourse, IntegrityError, lessons, lessonsOf, reorderChapters, saveChapter, saveCourse, saveLesson, technologies } from '../lib/learn/repo.ts';
import type { Chapter, Course, Lesson, Technology } from '../lib/learn/types.ts';

const tech: Technology = { id: 'js', name: 'JavaScript', category: 'web', order: 1, status: 'published' };
const course: Course = { id: 'js-1', techId: 'js', title: 'JS Fundamentals', description: '', category: 'web', difficulty: 'beginner', objectives: [], minutes: 60, order: 1, status: 'published' };
const ch = (id: string, order: number, status: Chapter['status'] = 'published'): Chapter => ({ id, courseId: 'js-1', title: id, description: '', objectives: [], order, status, requiredExercises: [] });
const lesson = (id: string, chapterId: string, order: number): Lesson => ({ id, chapterId, title: id, order, status: 'published', blocks: [] });

beforeEach(() => { for (const c of [technologies, courses, chapters, lessons]) c.clearMemory(); });

test('storage runs in memory mode in tests', async () => {
  assert.equal(process.env.KV_REST_API_URL, undefined);
  await technologies.put(tech); assert.equal((await technologies.get('js'))?.name, 'JavaScript');
});
test('a course needs an existing technology', async () => {
  await assert.rejects(saveCourse(course), IntegrityError);
  await technologies.put(tech); await saveCourse(course);
});
test('a chapter needs an existing course, a lesson needs an existing chapter', async () => {
  await assert.rejects(saveChapter(ch('a', 1)), IntegrityError);
  await technologies.put(tech); await saveCourse(course);
  await assert.rejects(saveLesson(lesson('l1', 'a', 1)), IntegrityError);
  await saveChapter(ch('a', 1)); await saveLesson(lesson('l1', 'a', 1));
});
test('chapters come back in order and drafts are hidden from learners', async () => {
  await technologies.put(tech); await saveCourse(course);
  await saveChapter(ch('b', 2)); await saveChapter(ch('a', 1)); await saveChapter(ch('c', 3, 'draft'));
  assert.deepEqual((await chaptersOf('js-1')).map((c) => c.id), ['a', 'b']);
  assert.deepEqual((await chaptersOf('js-1', false)).map((c) => c.id), ['a', 'b', 'c']);
});
test('parents with children cannot be deleted', async () => {
  await technologies.put(tech); await saveCourse(course); await saveChapter(ch('a', 1)); await saveLesson(lesson('l1', 'a', 1));
  await assert.rejects(deleteCourse('js-1'), IntegrityError);
  await assert.rejects(deleteChapter('a'), IntegrityError);
  await lessons.del('l1'); await deleteChapter('a'); await deleteCourse('js-1');
  assert.equal(await courses.get('js-1'), null);
});
test('reorder rewrites order and rejects unknown or duplicate ids', async () => {
  await technologies.put(tech); await saveCourse(course);
  await saveChapter(ch('a', 1)); await saveChapter(ch('b', 2)); await saveChapter(ch('c', 3));
  await reorderChapters('js-1', ['c', 'a', 'b']);
  assert.deepEqual((await chaptersOf('js-1')).map((c) => c.id), ['c', 'a', 'b']);
  await assert.rejects(reorderChapters('js-1', ['a', 'zzz']), IntegrityError);
  await assert.rejects(reorderChapters('js-1', ['a', 'a']), IntegrityError);
});
test('lessons are ordered within their chapter only', async () => {
  await technologies.put(tech); await saveCourse(course); await saveChapter(ch('a', 1)); await saveChapter(ch('b', 2));
  await saveLesson(lesson('x2', 'a', 2)); await saveLesson(lesson('x1', 'a', 1)); await saveLesson(lesson('y1', 'b', 1));
  assert.deepEqual((await lessonsOf('a')).map((l) => l.id), ['x1', 'x2']);
});
