import { NextResponse } from 'next/server';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';
import { issueCertificate } from '@/lib/learn/certificates';
import { courseProgress } from '@/lib/learn/progress';

// Needs a registered account and a course the server itself says is complete. The request only names the course.
export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Sign in first.', 401);
  if (me.guest) return err('Create a free account to get a certificate.', 403);
  if (await limited(req, 'certificate', 20, 3600)) return tooMany();
  const cp = await courseProgress(me.id, String(body.courseId ?? '').slice(0, 80));
  if (!cp) return err('Course not found.', 404);
  if (!cp.completed) return err('Finish the whole course first.', 403);
  const c = await issueCertificate(me.id, me.name, cp.course.id, cp.course.title);
  return NextResponse.json({ code: c.id });
}
