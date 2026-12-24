import { NextResponse } from 'next/server';
import { exercises } from '@/lib/learn/exercises';
import { exerciseDone } from '@/lib/learn/progress';
import { err } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';

// The reference solution is shown only to a learner who has already completed the exercise.
export async function GET(req: Request) {
  const me = await currentLearner(req);
  if (!me) return err('Sign in first.', 401);
  const id = new URL(req.url).searchParams.get('id') ?? '';
  const ex = await exercises.get(id);
  if (!ex || ex.status !== 'published') return err('Exercise not found.', 404);
  if (!(await exerciseDone(me.id, id))) return err('Complete the exercise first to see the solution.', 403);
  const solution = ex.kind === 'terminal' ? (ex.steps ?? []).map((t, i) => `${i + 1}. ${t.accept[0]}`).join('\n') : ex.solution;
  return NextResponse.json({ solution });
}
