import type { Category, Chapter, Course, Difficulty, Exercise, Lesson, Question, QuestionKind, QuestionStatus, Status, Technology } from './types.ts';

export const CATEGORIES: Category[] = ['web', 'mobile', 'fundamentals', 'backend', 'databases', 'apis', 'networking', 'security', 'engineering', 'ai', 'data'];
export const CATEGORY_LABEL: Record<Category, string> = {
  web: 'Web Development', mobile: 'Mobile Development', fundamentals: 'Programming Fundamentals', backend: 'Backend Development',
  databases: 'Databases', apis: 'APIs', networking: 'Networking', security: 'Cybersecurity',
  engineering: 'Software Engineering', ai: 'Artificial Intelligence', data: 'Data Analytics',
};
const DIFFICULTIES: Difficulty[] = ['beginner', 'intermediate', 'advanced'];

type R<T> = T | string; // a parsed value, or an error message
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\u0000/g, '').trim().slice(0, max) : '');
const slug = (v: unknown) => { const s = str(v, 60); return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s) && s.length >= 2 ? s : null; };
const int = (v: unknown, min: number, max: number, dflt: number) => { const n = Number(v); return Number.isInteger(n) && n >= min && n <= max ? n : dflt; };
const status = (v: unknown): Status => (v === 'published' ? 'published' : 'draft');
const list = (v: unknown, n: number, len: number) => (Array.isArray(v) ? v.map((x) => str(x, len)).filter(Boolean).slice(0, n) : []);
const isObj = (r: unknown): r is Record<string, unknown> => !!r && typeof r === 'object' && !Array.isArray(r);

export function parseTechnology(r: unknown): R<Technology> {
  if (!isObj(r)) return 'Invalid data.';
  const id = slug(r.id); if (!id) return 'Id must be lowercase letters, numbers and dashes (2–60 characters).';
  const name = str(r.name, 60); if (!name) return 'Name is required.';
  if (!CATEGORIES.includes(r.category as Category)) return 'Choose a category.';
  return { id, name, category: r.category as Category, order: int(r.order, 0, 9999, 100), status: status(r.status) };
}

export function parseCourse(r: unknown): R<Course> {
  if (!isObj(r)) return 'Invalid data.';
  const id = slug(r.id); if (!id) return 'Id must be lowercase letters, numbers and dashes (2–60 characters).';
  const techId = slug(r.techId); if (!techId) return 'Choose a technology.';
  const title = str(r.title, 120); if (!title) return 'Title is required.';
  if (!CATEGORIES.includes(r.category as Category)) return 'Choose a category.';
  if (!DIFFICULTIES.includes(r.difficulty as Difficulty)) return 'Choose a difficulty.';
  return {
    id, techId, title, description: str(r.description, 600), category: r.category as Category, difficulty: r.difficulty as Difficulty,
    objectives: list(r.objectives, 12, 200), minutes: int(r.minutes, 0, 6000, 60), order: int(r.order, 0, 9999, 100), status: status(r.status),
  };
}

export function parseChapter(r: unknown): R<Chapter> {
  if (!isObj(r)) return 'Invalid data.';
  const id = slug(r.id); if (!id) return 'Id must be lowercase letters, numbers and dashes (2–60 characters).';
  const courseId = slug(r.courseId); if (!courseId) return 'Choose a course.';
  const title = str(r.title, 120); if (!title) return 'Title is required.';
  return {
    id, courseId, title, description: str(r.description, 600), objectives: list(r.objectives, 12, 200),
    order: int(r.order, 0, 9999, 100), status: status(r.status), requiredExercises: [],
    ...(r.passMark === undefined ? {} : { passMark: int(r.passMark, 50, 100, 80) }),
    hasAssessment: r.hasAssessment === true, questionCount: int(r.questionCount, 3, 20, 5),
  };
}

export function parseLesson(r: unknown): R<Lesson> {
  if (!isObj(r)) return 'Invalid data.';
  const id = slug(r.id); if (!id) return 'Id must be lowercase letters, numbers and dashes (2–60 characters).';
  const chapterId = slug(r.chapterId); if (!chapterId) return 'Choose a chapter.';
  const title = str(r.title, 120); if (!title) return 'Title is required.';
  const body = typeof r.body === 'string' ? r.body.replace(/\u0000/g, '').slice(0, 20000) : '';
  return { id, chapterId, title, order: int(r.order, 0, 9999, 100), status: status(r.status), summary: str(r.summary, 300), body, ...(r.source === 'ai' ? { source: 'ai' as const } : {}), ...(typeof r.reviewedBy === 'string' ? { reviewedBy: str(r.reviewedBy, 40) } : {}) };
}

const KINDS: QuestionKind[] = ['multiple_choice', 'true_false', 'code_output', 'conceptual', 'reasoning'];
const QSTATUS: QuestionStatus[] = ['draft', 'approved', 'retired'];

/** Normalised text used to spot repeated questions, ignoring case, spacing and punctuation. */
export const fingerprint = (q: { prompt: string; code?: string }) => (q.prompt + ' ' + (q.code ?? '')).toLowerCase().replace(/[^a-z0-9]+/g, '');

export function parseQuestion(r: unknown, by = 'unknown'): R<Question> {
  if (!isObj(r)) return 'Invalid data.';
  const id = slug(r.id); if (!id) return 'Id must be lowercase letters, numbers and dashes (2–60 characters).';
  const chapterId = slug(r.chapterId); if (!chapterId) return 'Choose a chapter.';
  if (!KINDS.includes(r.kind as QuestionKind)) return 'Choose a question type.';
  const kind = r.kind as QuestionKind;
  const prompt = str(r.prompt, 500); if (!prompt) return 'The question text is required.';
  let options: { id: string; text: string }[];
  if (kind === 'true_false') options = [{ id: 'true', text: 'True' }, { id: 'false', text: 'False' }];
  else {
    const raw = Array.isArray(r.options) ? r.options.slice(0, 6) : [];
    options = raw.map((o, i) => ({ id: 'abcdef'[i], text: str(isObj(o) ? o.text : o, 200) }));
    if (options.length < 2 || options.some((o) => !o.text)) return 'Give between 2 and 6 answer options, none empty.';
    if (new Set(options.map((o) => o.text.toLowerCase())).size !== options.length) return 'Answer options must all be different.';
  }
  const correct = str(r.correct, 10);
  if (!options.some((o) => o.id === correct)) return 'Mark exactly one option as correct.';
  const status = QSTATUS.includes(r.status as QuestionStatus) ? (r.status as QuestionStatus) : 'draft';
  const explanation = str(r.explanation, 600);
  if (status === 'approved' && !explanation) return 'Approved questions need an explanation.';
  const difficulty = DIFFICULTIES.includes(r.difficulty as Difficulty) ? (r.difficulty as Difficulty) : 'beginner';
  const code = str(r.code, 2000);
  return {
    id, chapterId, kind, prompt, ...(code ? { code } : {}), options, correct, explanation, difficulty, status,
    source: r.source === 'ai' ? 'ai' : 'human', createdBy: str(r.createdBy, 40) || by, updatedAt: new Date().toISOString(),
  };
}

const code = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\u0000/g, '').replace(/\r\n/g, '\n').slice(0, max) : '');

export function parseExercise(r: unknown): R<Exercise> {
  if (!isObj(r)) return 'Invalid data.';
  const id = slug(r.id); if (!id) return 'Id must be lowercase letters, numbers and dashes (2–60 characters).';
  const chapterId = slug(r.chapterId); if (!chapterId) return 'Choose a chapter.';
  const title = str(r.title, 120); if (!title) return 'Title is required.';
  const kind = r.kind === 'terminal' ? 'terminal' : 'code';
  const rawSteps = kind === 'terminal' && Array.isArray(r.steps) ? r.steps.slice(0, 20) : [];
  const steps = rawSteps.map((t) => ({
    task: str(isObj(t) ? t.task : '', 300), accept: list(isObj(t) ? t.accept : [], 5, 120), output: code(isObj(t) ? t.output : '', 1500),
    ...(isObj(t) && str(t.hint, 300) ? { hint: str(t.hint, 300) } : {}), ...(isObj(t) && str(t.wrong, 300) ? { wrong: str(t.wrong, 300) } : {}),
  })).filter((t) => t.task || t.accept.length);
  if (steps.some((t) => !t.task || t.accept.length === 0)) return 'Every step needs a task and at least one accepted command.';
  const rawTests = kind === 'code' && Array.isArray(r.tests) ? r.tests.slice(0, 12) : [];
  const tests = rawTests.map((t) => ({ name: str(isObj(t) ? t.name : '', 100), check: code(isObj(t) ? t.check : '', 1000).trim() })).filter((t) => t.name || t.check);
  if (tests.some((t) => !t.name || !t.check)) return 'Every test needs a name and a check.';
  const st = status(r.status);
  if (st === 'published' && kind === 'code' && tests.length === 0) return 'Add at least one test before publishing.';
  if (st === 'published' && kind === 'terminal' && steps.length === 0) return 'Add at least one step before publishing.';
  return {
    id, chapterId, title, instructions: code(r.instructions, 4000), language: r.language === 'python' ? ('python' as const) : r.language === 'web' ? ('web' as const) : ('javascript' as const), starter: code(r.starter, 4000), solution: code(r.solution, 4000),
    hints: list(r.hints, 5, 300), tests, ...(kind === 'terminal' ? { kind: 'terminal' as const, steps } : {}), required: r.required !== false, order: int(r.order, 0, 9999, 100), status: st,
  };
}
