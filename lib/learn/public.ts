import { chapters, chaptersOf, courses, lessons, lessonsOf, technologies } from './repo.ts';
import type { Chapter, Course, Lesson, Technology } from './types.ts';
import { ensureLearnSeed } from './seed.ts';

const byOrder = <T extends { order: number; id: string }>(a: T, b: T) => a.order - b.order || a.id.localeCompare(b.id);

/** Everything below returns only published content whose whole parent chain is published. */
export async function catalog() {
  await ensureLearnSeed();
  const techs = (await technologies.all()).filter((t) => t.status === 'published').sort(byOrder);
  const ok = new Set(techs.map((t) => t.id));
  const cs = (await courses.all()).filter((c) => c.status === 'published' && ok.has(c.techId)).sort(byOrder);
  return { technologies: techs, courses: cs };
}

export async function courseOutline(courseId: string) {
  await ensureLearnSeed();
  const course = await courses.get(courseId);
  if (!course || course.status !== 'published') return null;
  const tech = await technologies.get(course.techId);
  if (!tech || tech.status !== 'published') return null;
  const chs = await chaptersOf(courseId);
  const outline = await Promise.all(chs.map(async (ch) => ({ chapter: ch, lessons: await lessonsOf(ch.id) })));
  return { course, tech, outline };
}

export async function lessonPage(lessonId: string): Promise<null | {
  lesson: Lesson; chapter: Chapter; course: Course; tech: Technology; prev: Lesson | null; next: Lesson | null; index: number; total: number;
}> {
  await ensureLearnSeed();
  const lesson = await lessons.get(lessonId);
  if (!lesson || lesson.status !== 'published') return null;
  const chapter = await chapters.get(lesson.chapterId);
  if (!chapter || chapter.status !== 'published') return null;
  const o = await courseOutline(chapter.courseId);
  if (!o) return null;
  // Reading order is the whole course flattened: chapter order, then lesson order.
  const flat = o.outline.flatMap((x) => x.lessons);
  const index = flat.findIndex((l) => l.id === lessonId);
  return { lesson, chapter, course: o.course, tech: o.tech, prev: flat[index - 1] ?? null, next: flat[index + 1] ?? null, index, total: flat.length };
}
