import { redis } from '../redis.ts';
import { exercises } from './exercises.ts';
import { questions } from './questions.ts';
import { chapters, courses, lessons } from './repo.ts';
import { WEB_COURSES } from './web-courses-data.ts';
import { parseChapter, parseCourse, parseExercise, parseLesson, parseQuestion } from './validate.ts';

let done: Promise<void> | null = null;

/** Adds each built-in Web course once, as unpublished drafts. Nothing is ever overwritten, so an admin's edits and decisions stay. */
export function ensureWebSeed(): Promise<void> {
  if (!done) done = run().catch((e) => { done = null; throw e; });
  return done;
}

const need = <T>(r: T | string, what: string): T => { if (typeof r === 'string') throw new Error(`Built-in Web course data is invalid (${what}): ${r}`); return r; };

async function run() {
  for (const c of WEB_COURSES) {
    const flag = `dc:learn:seeded-web:${c.course.id}`;
    if (redis ? await redis.get(flag) : await courses.get(c.course.id)) continue;
    const course = need(parseCourse({ ...c.course, status: 'draft' }), c.course.id);
    await courses.put(course);
    for (const ch of c.chapters) await chapters.put(need(parseChapter({ ...ch, courseId: course.id, status: 'draft' }), ch.id));
    for (const l of c.lessons) await lessons.put({ ...need(parseLesson({ ...l, status: 'draft' }), l.id), status: 'draft', source: 'ai' });
    for (const e of c.exercises) await exercises.put(need(parseExercise({ ...e, status: 'draft' }), e.id));
    for (const q of c.questions) await questions.put({ ...need(parseQuestion({ ...q, status: 'approved', source: 'ai', createdBy: 'built-in' }), q.id), createdBy: 'built-in', source: 'ai', status: 'approved' });
    if (redis) await redis.set(flag, '1');
  }
}
