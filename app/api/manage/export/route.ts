import { NextResponse } from 'next/server';
import { currentUser } from '@/lib/session';
import { allCards } from '@/lib/store';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { exercises } from '@/lib/learn/exercises';
import { questions } from '@/lib/learn/questions';
import { chapters, courses, lessons, technologies } from '@/lib/learn/repo';

export const dynamic = 'force-dynamic';

// Backup: every card, including drafts and trash, as a JSON download.
export async function GET(req: Request) {
  const me = await currentUser(req);
  if (me?.role !== 'admin') return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  await ensureLearnSeed();
  const body = JSON.stringify({ exportedAt: new Date().toISOString(), cards: await allCards(),
    learn: { technologies: await technologies.all(), courses: await courses.all(), chapters: await chapters.all(), lessons: await lessons.all(), questions: await questions.all(), exercises: await exercises.all() } }, null, 2);
  return new NextResponse(body, {
    headers: {
      'content-type': 'application/json',
      'content-disposition': `attachment; filename="dailycards-backup-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}
