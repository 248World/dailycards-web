import { NextResponse } from 'next/server';
import { userDetail } from '@/lib/learn/users-admin';
import { audit } from '@/lib/audit';
import { currentUser } from '@/lib/session';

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
