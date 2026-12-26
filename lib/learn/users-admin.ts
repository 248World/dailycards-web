// Admin view of registered learners. Guests are excluded here (they are counted, not listed). Read-only: nothing in this file changes an account.
import { accounts, type Account } from '../accounts/store.ts';
import { submittedAttempts } from './assessment.ts';
import { computeStats, xpFrom, type Rec } from './gamify.ts';
import { continueLearning, recordsOf } from './progress.ts';
import { chapters, lessons } from './repo.ts';
import { exercises } from './exercises.ts';

const DAY = 86_400_000;
type R = Rec & { courseId?: string; chapterId?: string; lessonId?: string };
const real = (recs: R[]) => recs.filter((r) => /^(l|e|a|c|t):/.test(r.id));

export type UserRow = { id: string; name: string; email: string; createdAt: string; lastActive: string | null; courses: number; progress: number; chapters: number; xp: number; status: 'active' | 'inactive' | 'suspended' };

export async function summaries(now = Date.now()): Promise<UserRow[]> {
  const people = (await accounts.all()).filter((a) => !a.guest);
  return Promise.all(people.map(async (a) => {
    const recs = (await recordsOf(a.id)) as R[];
    const act = real(recs).map((r) => r.at).sort();
    const prog = await continueLearning(a.id);
    const done = prog.reduce((n, c) => n + c.done, 0), total = prog.reduce((n, c) => n + c.total, 0);
    const lastActive = act.at(-1) ?? null;
    return {
      id: a.id, name: a.name, email: a.email ?? '', createdAt: a.createdAt, lastActive, courses: prog.length,
      progress: total ? Math.round((done / total) * 100) : 0, chapters: recs.filter((r) => r.id.startsWith('c:')).length,
      xp: xpFrom(recs, prog.filter((c) => c.completed).length),
      status: a.suspended ? 'suspended' : lastActive && Date.parse(lastActive) > now - 30 * DAY ? 'active' : 'inactive',
    };
  }));
}

export type Query = { q?: string; status?: string; from?: string; to?: string; sort?: string; dir?: string; page?: number; pageSize?: number };

export function queryUsers(rows: UserRow[], o: Query) {
  const q = (o.q ?? '').trim().toLowerCase();
  let r = rows.filter((u) => (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    && (!o.status || u.status === o.status) && (!o.from || u.createdAt.slice(0, 10) >= o.from) && (!o.to || u.createdAt.slice(0, 10) <= o.to));
  const key = ({ registered: 'createdAt', active: 'lastActive', xp: 'xp', progress: 'progress', name: 'name' } as const)[o.sort as 'registered'] ?? 'createdAt';
  const sign = o.dir === 'asc' ? 1 : -1;
  r = [...r].sort((a, b) => {
    const x = a[key] ?? '', y = b[key] ?? '';
    return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * sign || a.id.localeCompare(b.id);
  });
  const size = Math.min(100, Math.max(5, o.pageSize ?? 20)), pages = Math.max(1, Math.ceil(r.length / size)), page = Math.min(pages, Math.max(1, o.page ?? 1));
  return { rows: r.slice((page - 1) * size, page * size), total: r.length, page, pages };
}

export async function userDetail(id: string, now = new Date()) {
  const a: Account | null = await accounts.get(id);
  if (!a || a.guest) return null;
  const recs = (await recordsOf(id)) as R[];
  const [prog, attempts, chs, lss, exs] = await Promise.all([continueLearning(id), submittedAttempts(id), chapters.all(), lessons.all(), exercises.all()]);
  const stats = computeStats(recs, prog.filter((c) => c.completed).length, now);
  const ch = new Map(chs.map((c) => [c.id, c.title])), ls = new Map(lss.map((l) => [l.id, l.title])), ex = new Map(exs.map((e) => [e.id, e.title]));
  const idOf = (r: R, p: string) => r.id.slice(p.length);
  const pick = (p: string) => recs.filter((r) => r.id.startsWith(p)).sort((x, y) => y.at.localeCompare(x.at));
  return {
    account: { id: a.id, name: a.name, email: a.email ?? '', createdAt: a.createdAt, techs: a.techs, status: a.suspended ? 'suspended' : 'active' },
    lastActive: real(recs).map((r) => r.at).sort().at(-1) ?? null,
    xp: stats.xp, level: stats.level, streak: stats.streak,
    achievements: stats.achievements.filter((x) => x.earned).map((x) => ({ title: x.title, at: x.at })),
    courses: prog.map((c) => ({ title: c.title, done: c.done, total: c.total, completed: c.completed })),
    lessons: pick('l:').map((r) => ({ title: ls.get(idOf(r, 'l:')) ?? 'Removed lesson', at: r.at })),
    chapters: pick('c:').map((r) => ({ title: ch.get(idOf(r, 'c:')) ?? 'Removed chapter', at: r.at })),
    assessments: attempts.map((x) => ({ chapter: ch.get(x.chapterId) ?? 'Removed chapter', number: x.number, pct: x.pct, passed: x.passed, at: x.at })),
    exercises: [...pick('e:')].map((r) => ({ title: ex.get(idOf(r, 'e:')) ?? 'Removed exercise', at: r.at })),
  };
}
