import { NextResponse } from 'next/server';
import { clearLearnerSession } from '@/lib/learner-session';

export async function POST() {
  const res = NextResponse.json({ ok: true });
  clearLearnerSession(res);
  return res;
}
