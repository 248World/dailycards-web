import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { audit } from '@/lib/audit';
import { aiFromEnv, AiError, translateItem } from '@/lib/learn/ai';
import { exercises } from '@/lib/learn/exercises';
import { questions } from '@/lib/learn/questions';
import { chapters, courses, lessons } from '@/lib/learn/repo';
import { ensureLearnSeed } from '@/lib/learn/seed';
import {
  checkFields, isTLang, saveTranslation, setApproval, sourceOf, TKINDS, translationId, translations, translationState, type TKind, type Translation,
} from '@/lib/learn/translations';
import { hit } from '@/lib/ratelimit';
import { currentUser, isJson } from '@/lib/session';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
const no = (error: string, status: number) => NextResponse.json({ error }, { status });

async function entityOf(kind: TKind, id: string): Promise<Record<string, any> | null> {
  switch (kind) {
    case 'course': return courses.get(id);
    case 'chapter': return chapters.get(id);
    case 'lesson': return lessons.get(id);
    case 'exercise': return exercises.get(id);
    case 'question': return questions.get(id);
  }
}

// Staff can list, read, draft and edit French text. Only an admin can approve it, because approval is what puts it in front of learners.
export async function GET(req: Request) {
  const me = await currentUser(req);
  if (!me) return no('Sign in first.', 401);
  await ensureLearnSeed();
  const u = new URL(req.url).searchParams;
  const all = new Map((await translations.all()).filter((t) => t.lang === 'fr').map((t) => [t.id, t]));
  const state = (kind: TKind, e: Record<string, any>) => translationState(kind, e, all.get(translationId(kind, e.id)));

  const kind = u.get('kind') as TKind | null, id = u.get('id');
  if (kind && id) {
    if (!TKINDS.includes(kind)) return no('Unknown kind.', 400);
    const e = await entityOf(kind, id.slice(0, 120));
    if (!e) return no('Not found.', 404);
    const t = all.get(translationId(kind, e.id));
    return NextResponse.json({ kind, id: e.id, source: sourceOf(kind, e), fields: t?.fields ?? null, state: state(kind, e), by: t ? { source: t.source, updatedBy: t.updatedBy, reviewedBy: t.reviewedBy ?? null, updatedAt: t.updatedAt } : null });
  }

  const courseId = u.get('course');
  if (!courseId) return NextResponse.json({ courses: (await courses.all()).sort((a, b) => a.order - b.order).map((c) => ({ id: c.id, title: c.title })) });
  const course = await courses.get(courseId.slice(0, 120));
  if (!course) return no('Not found.', 404);
  const chs = (await chapters.all()).filter((c) => c.courseId === course.id).sort((a, b) => a.order - b.order);
  const chIds = new Set(chs.map((c) => c.id));
  const ls = (await lessons.all()).filter((l) => chIds.has(l.chapterId)).sort((a, b) => a.order - b.order);
  const es = (await exercises.all()).filter((x) => chIds.has(x.chapterId)).sort((a, b) => a.order - b.order);
  // Only approved questions are ever shown to learners, so only those are worth translating.
  const qs = (await questions.all()).filter((q) => chIds.has(q.chapterId) && q.status === 'approved');
  const row = (kind: TKind, e: Record<string, any>, title: string, chapter?: string) => ({ kind, id: e.id, title, chapter, state: state(kind, e), status: e.status });
  const items = [
    row('course', course, course.title),
    ...chs.flatMap((c) => [
      row('chapter', c, c.title, c.title),
      ...ls.filter((l) => l.chapterId === c.id).map((l) => row('lesson', l, l.title, c.title)),
      ...es.filter((x) => x.chapterId === c.id).map((x) => row('exercise', x, x.title, c.title)),
      ...qs.filter((q) => q.chapterId === c.id).map((q) => row('question', q, q.prompt.slice(0, 90), c.title)),
    ]),
  ];
  const counts = { missing: 0, draft: 0, approved: 0, outdated: 0 };
  for (const i of items) counts[i.state]++;
  return NextResponse.json({ course: { id: course.id, title: course.title }, items, counts, ai: !!aiFromEnv(process.env, fetch).key });
}

export async function POST(req: Request) {
  const me = await currentUser(req);
  if (!me) return no('Sign in first.', 401);
  if (!isJson(req)) return no('Bad request.', 415);
  const b = await req.json().catch(() => null) as Record<string, any> | null;
  const action = String(b?.action ?? ''), kind = b?.kind as TKind, id = String(b?.id ?? '').slice(0, 120);
  if (!TKINDS.includes(kind)) return no('Unknown kind.', 400);
  if (b?.lang !== undefined && !isTLang(b.lang)) return no('Unsupported language.', 400);
  const e = await entityOf(kind, id);
  if (!e) return no('Not found.', 404);
  const tid = translationId(kind, e.id);

  if (action === 'approve' || action === 'unapprove') {
    if (me.role !== 'admin') return no('Only an admin can approve translations.', 403);
    const t = await translations.get(tid);
    if (!t) return no('There is no French text to approve yet.', 404);
    if (action === 'approve' && translationState(kind, e, t) === 'outdated') return no('The English text changed after this was translated. Update the French first.', 409);
    await setApproval(tid, action === 'approve', me.username);
    revalidatePath('/'); // the cached home page carries course titles
    await audit(me.username, `translation-${action}`, `${kind}/${e.id}`);
    return NextResponse.json({ ok: true, state: action === 'approve' ? 'approved' : 'draft' });
  }

  if (action === 'save') {
    const checked = checkFields(kind, sourceOf(kind, e), b?.fields);
    if (typeof checked === 'string') return no(checked, 400);
    // A human edit always goes back to draft, so approved text cannot change without someone approving the new version.
    await saveTranslation(kind, e, 'fr', checked, me.username, 'human');
    await audit(me.username, 'translation-save', `${kind}/${e.id}`);
    return NextResponse.json({ ok: true, state: 'draft' });
  }

  if (action === 'generate') {
    const d = aiFromEnv(process.env, fetch);
    if (!d.key) return no('The AI assistant is not set up. Add GEMINI_API_KEY (free) in the hosting settings.', 503);
    // Allows a whole course to be drafted in a day, but still stops a runaway loop.
    if (!(await hit(`dc:ai-translate:${me.username}`, 400, 86400))) return no('Daily limit for AI translations reached. Try again tomorrow.', 429);
    const existing = await translations.get(tid);
    if (existing?.status === 'approved' && translationState(kind, e, existing) === 'approved' && !b?.force) return no('This is already approved. Choose “Translate again” to replace it with a new draft.', 409);
    try {
      const fields = await translateItem(d, kind, e);
      const t: Translation = await saveTranslation(kind, e, 'fr', fields, `ai (${me.username})`, 'ai');
      await audit(me.username, 'translation-ai', `${kind}/${e.id}`);
      return NextResponse.json({ ok: true, state: translationState(kind, e, t) });
    } catch (err) {
      if (err instanceof AiError) return no(err.message, 502);
      throw err;
    }
  }
  return no('Unknown action.', 400);
}
