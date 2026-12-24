import { NextResponse } from 'next/server';
import { alerts, assessmentStats } from '@/lib/learn/assessment';
import { bankStatus } from '@/lib/learn/questions';
import { chapters } from '@/lib/learn/repo';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error: 'Sign in first.' }, { status: 401 });
  await ensureLearnSeed();
  const stats = me.role === 'admin' ? await assessmentStats() : [];
  const rows = await Promise.all((await chapters.all()).filter((c) => c.hasAssessment).map(async (c) => ({
    chapterId: c.id, title: c.title, ...(await bankStatus(c.id)), ...(stats.find((s) => s.chapterId === c.id) ?? { attempts: 0, passRate: null, avgPct: null }),
  })));
  // Alerts stay until the bank is large enough again.
  const open = [];
  for (const a of await alerts.all()) { const st = await bankStatus(a.chapterId); if (!st.ready) open.push(a); else await alerts.del(a.id); }
  return NextResponse.json({ chapters: rows, alerts: open });
}
