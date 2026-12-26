import { NextResponse } from 'next/server';
import { buildAnalytics, cached } from '@/lib/learn/insights';
import { assessmentStats } from '@/lib/learn/assessment';
import { chapters, courses } from '@/lib/learn/repo';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

// Admin only. Aggregate counts: no names, emails or account ids.
export async function GET(req: Request) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error: 'Sign in first.' }, { status: 401 });
  if (me.role !== 'admin') return NextResponse.json({ error: 'Admins only.' }, { status: 403 });
  const data = await cached('analytics', 60_000, async () => {
    const [base, cs, ch, st] = await Promise.all([buildAnalytics(), courses.all(), chapters.all(), assessmentStats()]);
    const pub = (x: { status?: string }) => x.status === 'published';
    return { ...base, content: { courses: cs.filter(pub).length, chapters: ch.filter(pub).length }, assessments: { submitted: st.reduce((n, r) => n + r.attempts, 0), passed: st.reduce((n, r) => n + Math.round((r.attempts * r.passRate) / 100), 0), byChapter: st.length } };
  });
  return NextResponse.json(data, { headers: { 'cache-control': 'no-store' } });
}
