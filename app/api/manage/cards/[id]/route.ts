import { NextResponse } from 'next/server';
import { currentUser, isJson } from '@/lib/session';
import { getCard, purgeCard, putCard, statusOf } from '@/lib/store';

const no = (error: string, status: number) => NextResponse.json({ error }, { status });

// Status changes: submit, approve, reject, unpublish, trash, restore, purge.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const me = await currentUser(req);
  if (!me) return no('Sign in first.', 401);
  if (!isJson(req)) return no('Bad request.', 415);
  const { id } = await ctx.params;
  const body = await req.json().catch(() => null);
  const action = String(body?.action ?? '');
  const card = await getCard(id);
  if (!card) return no('Card not found.', 404);

  const admin = me.role === 'admin';
  const mine = card.createdBy === me.username;
  const st = statusOf(card);
  const stamp = { updatedBy: me.username, updatedAt: new Date().toISOString() };

  switch (action) {
    case 'submit':
      if (!(admin || mine)) return no('Not allowed.', 403);
      if (st !== 'draft') return no('Only drafts can be submitted.', 400);
      if (!card.sources) return no('Add your sources before submitting.', 400);
      await putCard({ ...card, ...stamp, status: 'review', reviewNote: undefined });
      break;
    case 'approve':
      if (!admin) return no('Only a publisher can approve.', 403);
      if (st !== 'review' && st !== 'draft') return no('Nothing to approve.', 400);
      await putCard({ ...card, ...stamp, status: 'published', reviewNote: undefined });
      break;
    case 'reject':
      if (!admin) return no('Only a publisher can send a card back.', 403);
      if (st !== 'review') return no('Only cards in review can be sent back.', 400);
      await putCard({ ...card, ...stamp, status: 'draft', reviewNote: String(body?.note ?? '').slice(0, 300) || 'Needs changes.' });
      break;
    case 'unpublish':
      if (!admin) return no('Only a publisher can unpublish.', 403);
      if (st !== 'published') return no('Card is not published.', 400);
      await putCard({ ...card, ...stamp, status: 'draft' });
      break;
    case 'trash':
      if (!(admin || (mine && st === 'draft'))) return no('Not allowed.', 403);
      if (st === 'trashed') return no('Already in trash.', 400);
      await putCard({ ...card, ...stamp, status: 'trashed', trashedFrom: st });
      break;
    case 'restore':
      if (!admin) return no('Only a publisher can restore.', 403);
      if (st !== 'trashed') return no('Card is not in trash.', 400);
      await putCard({ ...card, ...stamp, status: card.trashedFrom && card.trashedFrom !== 'trashed' ? card.trashedFrom : 'draft', trashedFrom: undefined });
      break;
    case 'purge':
      if (!admin) return no('Only a publisher can delete forever.', 403);
      if (st !== 'trashed') return no('Move it to trash first.', 400);
      await purgeCard(id);
      break;
    default:
      return no('Unknown action.', 400);
  }
  return NextResponse.json({ ok: true });
}
