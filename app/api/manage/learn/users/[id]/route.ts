import { NextResponse } from 'next/server';
import { userDetail } from '@/lib/learn/users-admin';
import { audit } from '@/lib/audit';
import { currentUser, isJson } from '@/lib/session';
import { setSuspended } from '@/lib/accounts/store';
import { dropCached } from '@/lib/learn/insights';

export const dynamic = 'force-dynamic';

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error: 'Sign in first.' }, { status: 401 });
  if (me.role !== 'admin') return NextResponse.json({ error: 'Admins only.' }, { status: 403 });
  const { id } = await ctx.params;
  const d = await userDetail(id.slice(0, 80));
  if (!d) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  await audit(me.username, 'view-user', id.slice(0, 40));
  return NextResponse.json(d);
}

// Suspend or restore a learner. Admins only. Never deletes anything: progress is kept and comes back when the account is restored.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const me = await currentUser(req);
  if (!me) return NextResponse.json({ error: 'Sign in first.' }, { status: 401 });
  if (me.role !== 'admin') return NextResponse.json({ error: 'Admins only.' }, { status: 403 });
  if (!isJson(req)) return NextResponse.json({ error: 'Bad request.' }, { status: 415 });
  const b = await req.json().catch(() => null);
  if (typeof b?.suspended !== 'boolean') return NextResponse.json({ error: 'Say whether to suspend or restore.' }, { status: 400 });
  const { id } = await ctx.params;
  const a = await setSuspended(id.slice(0, 80), b.suspended);
  if (!a) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  await audit(me.username, b.suspended ? 'suspend-user' : 'restore-user', id.slice(0, 40));
  await dropCached('users'); // so the list shows the new status at once
  return NextResponse.json({ ok: true, status: b.suspended ? 'suspended' : 'active' });
}
