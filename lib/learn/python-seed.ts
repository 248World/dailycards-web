import { redis } from '../redis.ts';
import { exercises } from './exercises.ts';
import { questions } from './questions.ts';
import { chapters, courses, lessons } from './repo.ts';
import { PYTHON_COURSES } from './python-courses-data.ts';
import { parseChapter, parseCourse, parseExercise, parseLesson, parseQuestion } from './validate.ts';

let done: Promise<void> | null = null;

/** Adds each built-in Python course once, as unpublished drafts. Nothing is ever overwritten, so an admin's edits and decisions stay. */
export function ensurePythonSeed(): Promise<void> {
  if (!done) done = run().catch((e) => { done = null; throw e; });
  return done;
}

const need = <T>(r: T | string, what: string): T => { if (typeof r === 'string') throw new Error(`Built-in Python course data is invalid (${what}): ${r}`); return r; };

async function run() {
  for (const c of PYTHON_COURSES) {
    const flag = `dc:learn:seeded-python:${c.course.id}`;
    if (redis ? await redis.get(flag) : await courses.get(c.course.id)) continue;
    const course = need(parseCourse({ ...c.course, status: 'draft' }), c.course.id);
    await courses.put(course);
    for (const ch of c.chapters) await chapters.put(need(parseChapter({ ...ch, courseId: course.id, status: 'draft' }), ch.id));
    for (const l of c.lessons) await lessons.put({ ...need(parseLesson({ ...l, status: 'draft' }), l.id), status: 'draft', source: 'ai' });
    for (const e of c.exercises) await exercises.put(need(parseExercise({ ...e, language: 'python', status: 'draft' }), e.id));
    for (const q of c.questions) await questions.put({ ...need(parseQuestion({ ...q, status: 'approved', source: 'ai', createdBy: 'built-in' }), q.id), createdBy: 'built-in', source: 'ai', status: 'approved' });
    if (redis) await redis.set(flag, '1');
  }
}
