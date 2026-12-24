import { NextResponse } from 'next/server';
import { audit } from '@/lib/audit';
import {
  chapters, courses, deleteChapter, deleteCourse, deleteTechnology, IntegrityError, lessons, saveChapter, saveCourse, saveLessonVersioned,
  technologies,
} from '@/lib/learn/repo';
import { exercises, ExerciseError, saveExercise } from '@/lib/learn/exercises';
import { questions, QuestionError, saveQuestion } from '@/lib/learn/questions';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { parseChapter, parseCourse, parseExercise, parseLesson, parseQuestion, parseTechnology } from '@/lib/learn/validate';
import { currentUser, isJson } from '@/lib/session';

export const dynamic = 'force-dynamic';
const no = (error: string, status: number) => NextResponse.json({ error }, { status });

const KINDS = {
  technologies: { col: technologies, parse: parseTechnology },
  courses: { col: courses, parse: parseCourse },
  chapters: { col: chapters, parse: parseChapter },
  lessons: { col: lessons, parse: parseLesson },
  questions: { col: questions, parse: (r: unknown) => parseQuestion(r) },
  exercises: { col: exercises, parse: parseExercise },
} as const;
type Kind = keyof typeof KINDS;
const kindOf = (k: string): Kind | null => (k in KINDS ? (k as Kind) : null);

// Staff only (admin or writer). Writers can draft; only admins can publish, change published content, or delete.
export async function GET(req: Request, ctx: { params: Promise<{ kind: string }> }) {
  const me = await currentUser(req);
  if (!me) return no('Sign in first.', 401);
  const kind = kindOf((await ctx.params).kind);
  if (!kind) return no('Not found.', 404);
  await ensureLearnSeed();
  return NextResponse.json({ items: await KINDS[kind].col.all() });
}

export async function POST(req: Request, ctx: { params: Promise<{ kind: string }> }) {
  const me = await currentUser(req);
  if (!me) return no('Sign in first.', 401);
  if (!isJson(req)) return no('Bad request.', 415);
  const kind = kindOf((await ctx.params).kind);
  if (!kind) return no('Not found.', 404);
  await ensureLearnSeed();
  const admin = me.role === 'admin';
  // Technologies shape the whole catalogue, so they are admin-only.
  if (kind === 'technologies' && !admin) return no('Only admins can change technologies.', 403);

  const parsed = KINDS[kind].parse(await req.json().catch(() => null)) as any;
  if (typeof parsed === 'string') return no(parsed, 400);
  const existing = await (KINDS[kind].col as any).get(parsed.id);
  if (kind === 'chapters') {
    // Switching an assessment on or off, or changing its rules, changes what every learner must do, so it is admin-only.
    const changed = ['hasAssessment', 'questionCount', 'passMark'].some((k) => (parsed[k] ?? undefined) !== (existing?.[k] ?? (k === 'hasAssessment' ? false : k === 'questionCount' ? 5 : undefined)));
    if (!admin && changed) return no('Only admins can change assessment settings.', 403);
    if (parsed.hasAssessment) {
      const need = parsed.questionCount ?? 5;
      const have = (await questions.all()).filter((q) => q.chapterId === parsed.id && q.status === 'approved').length;
      if (have < need) return no(`Approve at least ${need} questions for this chapter first (it has ${have}).`, 400);
    }
  }
  if (kind === 'questions') {
    const ch = await chapters.get(parsed.chapterId);
    if (!ch) return no('Unknown chapter.', 400);
    if (!admin && (parsed.status !== 'draft' || (existing && existing.status !== 'draft'))) return no('Only admins can approve or change approved questions.', 403);
    // Questions already in use keep their answer key per attempt, so editing is safe, but ownership stays with the author.
    parsed.createdBy = existing?.createdBy ?? me.username;
  }
  if (!admin && kind !== 'questions') {
    if (parsed.status === 'published') return no('Only admins can publish.', 403);
    if (existing && existing.status === 'published') return no('Only admins can change published content.', 403);
  }
  try {
    if (kind === 'technologies') await technologies.put(parsed as any);
    else if (kind === 'courses') await saveCourse(parsed as any);
    else if (kind === 'chapters') await saveChapter({ ...(parsed as any), requiredExercises: existing?.requiredExercises ?? [] });
    else if (kind === 'questions') await saveQuestion(parsed as any);
    else if (kind === 'exercises') await saveExercise(parsed as any);
    else {
      // An AI-drafted lesson keeps its mark; publishing it records which admin reviewed and published it.
      if (existing?.source === 'ai') { parsed.source = 'ai'; parsed.reviewedBy = existing.reviewedBy; }
      if (parsed.source === 'ai' && parsed.status === 'published') parsed.reviewedBy = me.username;
      await saveLessonVersioned(parsed as any, me.username);
    }
  } catch (e) {
    if (e instanceof IntegrityError || e instanceof QuestionError || e instanceof ExerciseError) return no(e.message + '.', 400);
    throw e;
  }
  const published = parsed.status === 'published' || parsed.status === 'approved';
  await audit(me.username, existing ? (existing.status !== parsed.status ? (published ? 'publish' : 'unpublish') : 'update') : 'create', `${kind}/${parsed.id}`);
  return NextResponse.json({ item: parsed });
}

export async function DELETE(req: Request, ctx: { params: Promise<{ kind: string }> }) {
  const me = await currentUser(req);
  if (me?.role !== 'admin') return no('Not allowed.', 403);
  const kind = kindOf((await ctx.params).kind);
  if (!kind) return no('Not found.', 404);
  const id = new URL(req.url).searchParams.get('id') ?? '';
  try {
    if (kind === 'technologies') await deleteTechnology(id);
    else if (kind === 'courses') await deleteCourse(id);
    else if (kind === 'chapters') await deleteChapter(id);
    else if (kind === 'questions') await questions.del(id);
    else if (kind === 'exercises') await exercises.del(id);
    else await lessons.del(id);
  } catch (e) {
    if (e instanceof IntegrityError) return no(e.message + '. Delete or move its contents first.', 409);
    throw e;
  }
  await audit(me.username, 'delete', `${kind}/${id}`);
  return NextResponse.json({ ok: true });
}
