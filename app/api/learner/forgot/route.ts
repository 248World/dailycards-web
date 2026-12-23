import { NextResponse } from 'next/server';
import { createReset, RESET_MINUTES } from '@/lib/accounts/store';
import { normalizeEmail } from '@/lib/accounts/validate';
import { sendEmail } from '@/lib/email';
import { siteOrigin } from '@/lib/site';
import { jsonBody, limited, tooMany } from '@/lib/learner-api';

// Always answers the same way, so this cannot be used to discover which emails are registered.
export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const email = normalizeEmail(body.email);
  if (await limited(req, 'forgot', 5, 3600) || (email && await limited(req, 'forgot-email', 3, 3600, ':' + email))) return tooMany();
  const r = await createReset(email);
  if (r) {
    const link = `${siteOrigin(req)}/reset?token=${encodeURIComponent(r.token)}`;
    await sendEmail(r.email, 'Reset your DailyCards password',
      `Someone asked to reset the password for your DailyCards account.\n\nUse this link within ${RESET_MINUTES} minutes:\n${link}\n\nIf this was not you, ignore this email. Your password stays the same.\n\nVarnex Solutions`);
  }
  return NextResponse.json({ ok: true });
}
