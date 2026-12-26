import { NextResponse } from 'next/server';
import { cached } from '@/lib/learn/insights';
import { queryUsers, summaries, type UserRow } from '@/lib/learn/users-admin';
import { audit } from '@/lib/audit';
import { currentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

// Admin only. Registered learners' names and emails are personal data, so every listing is recorded in the audit log.
export async function GET(req: Request) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error: 'Sign in first.' }, { status: 401 });
  if (me.role !== 'admin') return NextResponse.json({ error: 'Admins only.' }, { status: 403 });
  const u = new URL(req.url).searchParams;
  const rows = await cached<UserRow[]>('users', 60_000, () => summaries());
  await audit(me.username, 'view-users', (u.get('q') ? 'search' : 'list'));
  return NextResponse.json(queryUsers(rows, { q: u.get('q') ?? '', status: u.get('status') ?? '', from: u.get('from') ?? '', to: u.get('to') ?? '', sort: u.get('sort') ?? '', dir: u.get('dir') ?? '', page: Number(u.get('page')) || 1, pageSize: Number(u.get('size')) || 20 }));
}
