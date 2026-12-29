import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { LANG_COOKIE } from '@/lib/i18n';
import { withLocalUnlocked } from '@/lib/learn/localize';
import { ensureLearnSeed } from '@/lib/learn/seed';
import { MAX_COMMAND } from '@/lib/learn/terminal';
import { terminalAdvance } from '@/lib/learn/progress';
import { err, jsonBody, limited, tooMany } from '@/lib/learner-api';
import { currentLearner } from '@/lib/learner-session';
import { getT } from '@/lib/i18n-server';
import { localizerFor } from '@/lib/learn/localize';

// One command of a guided terminal exercise. The server decides whether it is right; the answers never leave the server.
export async function POST(req: Request) {
  const body = await jsonBody(req);
  if (body instanceof NextResponse) return body;
  const me = await currentLearner(req);
  if (!me) return err('Sign in or enter as a free player to use the terminal.', 401);
  if (await limited(req, 'terminal', 600, 3600)) return tooMany();
  const command = typeof body.command === 'string' ? body.command : '';
  if (command.length > MAX_COMMAND * 2) return err('That command is too long.', 400);
  await ensureLearnSeed();
  const L = await localizerFor((await getT()).lang);
  const r = await terminalAdvance(me.id, String(body.exerciseId ?? ''), command, body.reset === true, (e) => L.exercise(e) as typeof e);
  if (!r.ok) return err(r.error === 'locked' ? 'Finish the earlier chapters first.' : 'Exercise not found.', r.error === 'locked' ? 403 : 404);
  return NextResponse.json(await withLocalUnlocked(r, (await cookies()).get(LANG_COOKIE)?.value ?? 'en'));
}
