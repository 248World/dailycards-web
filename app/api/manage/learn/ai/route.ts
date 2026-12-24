import { NextResponse } from 'next/server';
import { audit } from '@/lib/audit';
import { AiError, draftLesson, draftQuestions } from '@/lib/learn/ai';
import { chapters, courses, lessons, lessonsOf, saveLessonVersioned } from '@/lib/learn/repo';
import { questions, saveQuestion } from '@/lib/learn/questions';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { hit } from '@/lib/ratelimit';
import { currentUser, isJson } from '@/lib/session';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
const no = (error: string, status: number) => NextResponse.json({ error }, { status });
const deps = () => ({ fetch, key: process.env.ANTHROPIC_API_KEY, model: process.env.AI_MODEL || undefined });

// Staff only. Whatever the model writes is saved as a DRAFT; nothing it produces is ever published automatically.
export async function GET(req: Request) {
  if (!(await currentUser(req))) return no('Sign in first.', 401);
  return NextResponse.json({ configured: !!process.env.ANTHROPIC_API_KEY }); // never the key itself
}

export async function POST(req: Request) {
  const me = await currentUser(req);
  if (!me) return no('Sign in first.', 401);
  if (!isJson(req)) return no('Bad request.', 415);
  const b = await req.json().catch(() => null) as Record<string, unknown> | null;
  await ensureLearnSeed();
  const ch = await chapters.get(String(b?.chapterId ?? ''));
  if (!ch) return no('Choose a chapter.', 400);
  const course = await courses.get(ch.courseId);
  if (!course) return no('Chapter has no course.', 400);
  if (!process.env.ANTHROPIC_API_KEY) return no('The AI assistant is not set up. Add ANTHROPIC_API_KEY in the hosting settings.', 503);
  // Each call costs money, so it is capped per person per day.
  if (!(await hit(`dc:ai:${me.username}`, 20, 86400))) return no('Daily limit for the AI assistant reached (20). Try again tomorrow.', 429);

  try {
    if (b?.kind === 'lesson') {
      const topic = String(b.topic ?? '').trim().slice(0, 200);
      if (topic.length < 3) return no('Describe the lesson topic.', 400);
      const existing = await lessonsOf(ch.id, false);
      const order = (existing.reduce((m, l) => Math.max(m, l.order), 0) || 0) + 1;
      const lesson = await draftLesson(deps(), ch.id, order, { chapterTitle: ch.title, courseTitle: course.title, topic, notes: String(b.notes ?? ''), objectives: ch.objectives }, me.username);
      await saveLessonVersioned(lesson, `ai (${me.username})`);
      await audit(me.username, 'ai-draft', `lessons/${lesson.id}`);
      return NextResponse.json({ created: [{ kind: 'lessons', id: lesson.id, title: lesson.title }] });
    }
    if (b?.kind === 'questions') {
      const mine = await lessonsOf(ch.id, false);
      const source = mine.map((l) => `# ${l.title}\n${l.body}`).join('\n\n');
      if (source.length < 200) return no('Write the chapter lessons first: questions are drafted from them.', 400);
      const existing = (await questions.all()).filter((q) => q.chapterId === ch.id).map((q) => q.prompt);
      const { questions: qs, skipped } = await draftQuestions(deps(), ch.id, { chapterTitle: ch.title, courseTitle: course.title, count: Number(b.count) || 5, source, existing }, me.username);
      for (const q of qs) await saveQuestion(q);
      await audit(me.username, 'ai-draft', `questions x${qs.length} in ${ch.id}`);
      return NextResponse.json({ created: qs.map((q) => ({ kind: 'questions', id: q.id, title: q.prompt })), skipped });
    }
    return no('Choose what to draft: a lesson or questions.', 400);
  } catch (e) {
    if (e instanceof AiError) return no(e.message, 502);
    throw e;
  }
}
