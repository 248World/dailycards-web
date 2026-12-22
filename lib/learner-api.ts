import { NextResponse } from 'next/server';
import { configured, isJson } from './session';
import { clientIp, hit } from './ratelimit';

export const err = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Common checks for every state-changing learner endpoint. Returns an error response, or the parsed JSON body. */
export async function jsonBody(req: Request): Promise<NextResponse | Record<string, unknown>> {
  if (!configured()) return err('Server is not configured. Set ADMIN_PASSWORD in Vercel.', 503);
  if (!isJson(req)) return err('Bad request.', 415);
  const body = await req.json().catch(() => null);
  return body && typeof body === 'object' ? (body as Record<string, unknown>) : err('Bad request.', 400);
}

export const limited = async (req: Request, bucket: string, max: number, windowSec: number, extra = '') =>
  !(await hit(`dailycards:rl:${bucket}:${clientIp(req)}${extra}`, max, windowSec));

export const tooMany = () => err('Too many attempts. Please wait a while and try again.', 429);
