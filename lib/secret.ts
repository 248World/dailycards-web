import { createHmac } from 'crypto';

// One signing secret for every cookie: SESSION_SECRET if set, otherwise derived from ADMIN_PASSWORD.
export const sessionSecret = (): string | null => {
  const s = process.env.SESSION_SECRET;
  if (s) return s;
  const p = process.env.ADMIN_PASSWORD;
  return p ? createHmac('sha256', 'dailycards-session').update(p).digest('hex') : null;
};
