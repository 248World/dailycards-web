import { NextResponse } from 'next/server';
import { audit } from '@/lib/audit';
import {
  chapters, courses, deleteChapter, deleteCourse, deleteTechnology, IntegrityError, lessons, saveChapter, saveCourse, saveLessonVersioned,
  technologies,
} from '@/lib/learn/repo';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { parseChapter, parseCourse, parseLesson, parseTechnology } from '@/lib/learn/validate';
import { currentUser, isJson } from '@/lib/session';

export const dynamic = 'force-dynamic';
const no = (error: string, status: number) => NextResponse.json({ error }, { status });

const KINDS = {
  technologies: { col: technologies, parse: parseTechnology },
  courses: { col: courses, parse: parseCourse },
  chapters: { col: chapters, parse: parseChapter },
  lessons: { col: lessons, parse: parseLesson },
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

  const parsed = KINDS[kind].parse(await req.json().catch(() => null));
  if (typeof parsed === 'string') return no(parsed, 400);
  const existing = await (KINDS[kind].col as any).get(parsed.id);
  if (!admin) {
    if (parsed.status === 'published') return no('Only admins can publish.', 403);
    if (existing && existing.status === 'published') return no('Only admins can change published content.', 403);
  }
  try {
    if (kind === 'technologies') await technologies.put(parsed as any);
    else if (kind === 'courses') await saveCourse(parsed as any);
    else if (kind === 'chapters') await saveChapter({ ...(parsed as any), requiredExercises: existing?.requiredExercises ?? [] });
    else await saveLessonVersioned(parsed as any, me.username);
  } catch (e) {
    if (e instanceof IntegrityError) return no(e.message + '.', 400);
    throw e;
  }
  const published = parsed.status === 'published';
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
    else await lessons.del(id);
  } catch (e) {
    if (e instanceof IntegrityError) return no(e.message + '. Delete or move its contents first.', 409);
    throw e;
  }
  await audit(me.username, 'delete', `${kind}/${id}`);
  return NextResponse.json({ ok: true });
}
