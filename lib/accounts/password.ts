import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

export const hashPw = (pw: string, salt = randomBytes(16).toString('hex')) =>
  `${salt}:${scryptSync(pw, salt, 64).toString('hex')}`;

export const checkPw = (pw: string, stored: string) => {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const a = Buffer.from(scryptSync(pw, salt, 64).toString('hex'));
  const b = Buffer.from(hash);
  return a.length === b.length && timingSafeEqual(a, b);
};

// Verified against when the account does not exist, so response time does not reveal which emails are registered.
export const DUMMY_HASH = hashPw('dummy-password-for-timing');
