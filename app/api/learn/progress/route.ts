import { NextResponse } from 'next/server';
import { continueLearning } from '@/lib/learn/progress';
import { currentLearner } from '@/lib/learner-session';
import { getT } from '@/lib/i18n-server';
import { localizerFor } from '@/lib/learn/localize';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const me = await currentLearner(req);
  const L = await localizerFor((await getT()).lang);
  const list = me ? await continueLearning(me.id) : [];
  return NextResponse.json({ courses: list.map((c) => ({ ...c, title: L.course({ id: c.courseId, title: c.title }).title })) });
}
