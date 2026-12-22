import { NextResponse } from 'next/server';
import { publicView } from '@/lib/accounts/store';
import { emailConfigured } from '@/lib/email';
import { currentLearner } from '@/lib/learner-session';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const a = await currentLearner(req);
  return NextResponse.json({
    account: a ? publicView(a) : null,
    options: { google: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET), email: emailConfigured() },
  });
}
