import { NextResponse } from 'next/server';
import { audit } from '@/lib/audit';
import { exercises } from '@/lib/learn/exercises';
import { questions } from '@/lib/learn/questions';
import { chapters, courses, lessons } from '@/lib/learn/repo';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { currentUser, isJson } from '@/lib/session';
import { dropCached } from '@/lib/learn/insights';

export const dynamic = 'force-dynamic';
const no = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Admin only. Makes a reviewed course live in one step: the course, its chapters, lessons and exercises. It refuses if an assessment would be short of approved questions. */
export async function POST(req: Request) {
  const me = await currentUser(req);
  if (me?.role !== 'admin') return no('Only admins can publish.', 403);
  if (!isJson(req)) return no('Bad request.', 415);
  const body = await req.json().catch(() => null);
  const id = String(body?.courseId ?? '');
  await ensureLearnSeed();
  const course = await courses.get(id);
  if (!course) return no('Course not found.', 404);
  const chs = (await chapters.all()).filter((c) => c.courseId === id);
  if (chs.length === 0) return no('This course has no chapters yet.', 400);
  const allQ = await questions.all();
  for (const c of chs) {
    const have = allQ.filter((q) => q.chapterId === c.id && q.status === 'approved').length;
    if (c.hasAssessment && have < (c.questionCount ?? 5)) return no(`“${c.title}” needs at least ${c.questionCount ?? 5} approved questions (it has ${have}).`, 400);
  }
  const chIds = new Set(chs.map((c) => c.id));
  const ls = (await lessons.all()).filter((l) => chIds.has(l.chapterId));
  const ex = (await exercises.all()).filter((e) => chIds.has(e.chapterId));
  for (const e of ex) if (e.kind !== 'terminal' && e.tests.length === 0) return no(`Exercise “${e.title}” has no tests.`, 400);
  let n = 0;
  const live = async <T extends { status: string }>(col: { put(x: T): Promise<unknown> }, items: T[]) => { for (const x of items) if (x.status !== 'published') { await col.put({ ...x, status: 'published' }); n++; } };
  await live(chapters as any, chs); await live(lessons as any, ls.map((l) => (l.source === 'ai' ? { ...l, reviewedBy: me.username } : l))); await live(exercises as any, ex);
  if (course.status !== 'published') { await courses.put({ ...course, status: 'published' }); n++; }
  await audit(me.username, 'publish', `course/${id} (everything in it)`);
  dropCached('analytics');
  return NextResponse.json({ ok: true, changed: n });
}
