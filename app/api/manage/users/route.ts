import { NextResponse } from 'next/server';
import { currentUser, isJson } from '@/lib/session';
import { createUser, deleteUser, listUsers, ownerName } from '@/lib/users';

export const dynamic = 'force-dynamic';
const no = (error: string, status: number) => NextResponse.json({ error }, { status });

async function adminOnly(req: Request) {
  const me = await currentUser(req);
  return me?.role === 'admin' ? me : null;
}

export async function GET(req: Request) {
  if (!(await adminOnly(req))) return no('Not allowed.', 403);
  return NextResponse.json({ users: [{ username: ownerName(), role: 'admin', createdAt: '', owner: true }, ...(await listUsers())] });
}

export async function POST(req: Request) {
  if (!(await adminOnly(req))) return no('Not allowed.', 403);
  if (!isJson(req)) return no('Bad request.', 415);
  const b = await req.json().catch(() => null);
  const role = b?.role === 'admin' ? 'admin' : 'writer';
  const err = await createUser(String(b?.username ?? '').trim().toLowerCase(), String(b?.password ?? ''), role);
  return err ? no(err, 400) : NextResponse.json({ ok: true }, { status: 201 });
}

export async function DELETE(req: Request) {
  if (!(await adminOnly(req))) return no('Not allowed.', 403);
  const u = new URL(req.url).searchParams.get('username') ?? '';
  if (u === ownerName()) return no('The owner account cannot be removed.', 400);
  await deleteUser(u);
  return NextResponse.json({ ok: true });
}
