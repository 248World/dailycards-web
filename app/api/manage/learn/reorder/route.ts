import { NextResponse } from 'next/server';
import { audit } from '@/lib/audit';
import { IntegrityError, reorderChapters, reorderLessons } from '@/lib/learn/repo';
import { currentUser, isJson } from '@/lib/session';

const no = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const me = await currentUser(req);
  if (me?.role !== 'admin') return no('Not allowed.', 403);
  if (!isJson(req)) return no('Bad request.', 415);
  const b = await req.json().catch(() => null);
  const ids: string[] = Array.isArray(b?.ids) ? b.ids.map(String) : [];
  const parent = String(b?.parentId ?? '');
  try {
    if (b?.kind === 'chapters') await reorderChapters(parent, ids);
    else if (b?.kind === 'lessons') await reorderLessons(parent, ids);
    else return no('Bad request.', 400);
  } catch (e) {
    if (e instanceof IntegrityError) return no(e.message + '.', 400);
    throw e;
  }
  await audit(me.username, 'reorder', `${b.kind}/${parent}`);
  return NextResponse.json({ ok: true });
}
