import { NextResponse } from 'next/server';
import { defaultStore, dayOf, isBot, recordVisit, visitorHash } from '@/lib/analytics/visits';
import { limited } from '@/lib/learner-api';
import { clientIp } from '@/lib/ratelimit';
import { currentLearner, ENTRY } from '@/lib/learner-session';
import { sessionSecret } from '@/lib/secret';

export const dynamic = 'force-dynamic';

// Anonymous page-view counter. It stores totals only: no IP address, no cookie id, no user agent. Country comes from the hosting platform's own header, never from the browser.
export async function POST(req: Request) {
  const ua = req.headers.get('user-agent') ?? '';
  const body = await req.json().catch(() => null);
  const secret = sessionSecret();
  if (!body || typeof body.path !== 'string' || !secret || isBot(ua)) return new NextResponse(null, { status: 204 });
  if (await limited(req, 'track', 120, 60)) return new NextResponse(null, { status: 204 });

  const h = req.headers;
  const onVercel = !!process.env.VERCEL; // these headers are only trustworthy when the platform sets them
  const country = onVercel ? (h.get('x-vercel-ip-country') ?? '').toUpperCase() : '';
  let city = '';
  try { city = onVercel ? decodeURIComponent(h.get('x-vercel-ip-city') ?? '') : ''; } catch {}
  const me = await currentLearner(req);
  const entry = (h.get('cookie') ?? '').split(';').map((s) => s.trim()).find((s) => s.startsWith(ENTRY + '='))?.slice(ENTRY.length + 1);
  const today = dayOf(Date.now());
  await recordVisit(defaultStore(), {
    path: body.path, ua, country, city: city || undefined,
    referrer: typeof body.referrer === 'string' ? body.referrer.slice(0, 300) : undefined, host: h.get('host') ?? undefined,
    kind: me ? (me.guest ? 'guest' : 'registered') : 'visitor',
    returning: !!entry && /^\d{4}-\d{2}-\d{2}$/.test(entry) && entry < today,
    vhash: visitorHash(secret, clientIp(req), ua, today),
  });
  return new NextResponse(null, { status: 204 });
}
