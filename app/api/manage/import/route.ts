import { NextResponse } from 'next/server';
import { currentUser, isJson } from '@/lib/session';
import { putCard } from '@/lib/store';
import { parseCard } from '@/lib/validate';
import { Card, Status } from '@/lib/types';
import { chapters, courses, lessons, technologies } from '@/lib/learn/repo';
import { parseChapter, parseCourse, parseExercise, parseLesson, parseQuestion, parseTechnology } from '@/lib/learn/validate';
import { exercises } from '@/lib/learn/exercises';
import { questions } from '@/lib/learn/questions';
import { audit } from '@/lib/audit';

const statuses: Status[] = ['draft', 'review', 'published', 'trashed'];

// Restore from a backup file. Cards with the same id are overwritten.
export async function POST(req: Request) {
  const me = await currentUser(req);
  if (me?.role !== 'admin') return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  if (!isJson(req)) return NextResponse.json({ error: 'Bad request.' }, { status: 415 });
  const b = await req.json().catch(() => null);
  const list: any[] = Array.isArray(b?.cards) ? b.cards.slice(0, 500) : [];
  let ok = 0;
  const skipped: string[] = [];
  for (const raw of list) {
    const p = parseCard(raw);
    if (typeof p === 'string') { skipped.push(`${raw?.title ?? raw?.id ?? '?'}: ${p}`); continue; }
    const card: Card = {
      ...p,
      status: statuses.includes(raw?.status) ? raw.status : 'draft',
      createdBy: String(raw?.createdBy ?? me.username).slice(0, 40),
      updatedBy: me.username,
      updatedAt: new Date().toISOString(),
    };
    await putCard(card);
    ok++;
  }
  // Learning content: validated the same way as edits. Parents are restored before children.
  let learn = 0;
  const L = b?.learn ?? {};
  const sets: [unknown, (r: unknown) => any, { put: (x: any) => Promise<void> }][] = [
    [L.technologies, parseTechnology, technologies], [L.courses, parseCourse, courses], [L.chapters, parseChapter, chapters], [L.lessons, parseLesson, lessons],
    [L.questions, (r) => parseQuestion(r), questions], [L.exercises, parseExercise, exercises],
  ];
  for (const [rows, parse, col] of sets) {
    for (const raw of (Array.isArray(rows) ? rows.slice(0, 2000) : [])) {
      const p = parse(raw);
      if (typeof p === 'string') { skipped.push(`${(raw as any)?.title ?? (raw as any)?.id ?? '?'}: ${p}`); continue; }
      await col.put(p); learn++;
    }
  }
  await audit(me.username, 'import', `${ok} cards, ${learn} learning items`);
  return NextResponse.json({ restored: ok, learnRestored: learn, skipped });
}
