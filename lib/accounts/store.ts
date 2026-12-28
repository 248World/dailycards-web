import { deleteCertificates } from '../learn/certificates.ts';
import { createHash, randomBytes } from 'crypto';
import { Collection } from '../db/kv.ts';
import { deleteAttempts } from '../learn/assessment.ts';
import { deleteProgress } from '../learn/progress.ts';
import { checkPw, DUMMY_HASH, hashPw } from './password.ts';
import { cleanName, cleanTechs, normalizeEmail, validEmail, validPassword } from './validate.ts';

export type Account = {
  id: string;
  guest: boolean;
  name: string;
  email?: string;
  hash?: string;
  googleId?: string;
  techs: string[];
  /** Bumped when the password changes, which invalidates every older session. */
  pwv: number;
  suspended?: boolean;
  createdAt: string;
};
export type PublicAccount = Pick<Account, 'id' | 'guest' | 'name' | 'email' | 'techs' | 'createdAt'>;

export const accounts = new Collection<Account>('dc:accounts');
const emails = new Collection<{ id: string; accountId: string }>('dc:emails');
const googleIds = new Collection<{ id: string; accountId: string }>('dc:google');
const resets = new Collection<{ id: string; accountId: string; exp: number }>('dc:resets');

/** Test helper: wipes the in-memory collections. Has no effect when Redis is connected. */
export const clearAllMemory = () => [accounts, emails, googleIds, resets].forEach((c) => c.clearMemory());

export const RESET_MINUTES = 60;
export const publicView = (a: Account): PublicAccount => ({ id: a.id, guest: a.guest, name: a.name, email: a.email, techs: a.techs, createdAt: a.createdAt });
const newId = (prefix: string) => `${prefix}_${randomBytes(16).toString('hex')}`;
const sha = (s: string) => createHash('sha256').update(s).digest('hex');

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };
const fail = (error: string): { ok: false; error: string } => ({ ok: false, error });

export async function createGuest(): Promise<Account> {
  const a: Account = { id: newId('g'), guest: true, name: 'Free Learner', techs: [], pwv: 1, createdAt: new Date().toISOString() };
  await accounts.put(a);
  return a;
}

/** Register a new account. If a guest account id is passed, that guest is upgraded in place so its data is kept. */
export async function register(input: { email: unknown; password: unknown; name: unknown }, guestId?: string): Promise<Result<Account>> {
  const email = normalizeEmail(input.email);
  if (!validEmail(email)) return fail('Enter a valid email address.');
  const pwErr = validPassword(input.password);
  if (pwErr) return fail(pwErr);
  const name = cleanName(input.name) || email.split('@')[0];

  let acct: Account | null = guestId ? await accounts.get(guestId) : null;
  if (acct && !acct.guest) acct = null;
  const id = acct?.id ?? newId('u');
  // Claim the email first and atomically, so two simultaneous sign-ups cannot both win.
  if (!(await emails.putIfAbsent({ id: email, accountId: id }))) return fail('An account with that email already exists. Try signing in.');

  const next: Account = {
    ...(acct ?? { techs: [], createdAt: new Date().toISOString() }),
    id, guest: false, name, email, hash: hashPw(String(input.password)), pwv: (acct?.pwv ?? 0) + 1,
  };
  await accounts.put(next);
  return { ok: true, value: next };
}

export async function loginWithPassword(emailRaw: unknown, password: unknown): Promise<Result<Account>> {
  const email = normalizeEmail(emailRaw);
  const claim = email ? await emails.get(email) : null;
  const acct = claim ? await accounts.get(claim.accountId) : null;
  // Always do one hash comparison so a missing account takes as long as a wrong password.
  const ok = checkPw(String(password ?? '').slice(0, 200), acct?.hash ?? DUMMY_HASH);
  if (!acct || !acct.hash || !ok) return fail('Wrong email or password.');
  if (acct.suspended) return fail('This account is suspended.');
  return { ok: true, value: acct };
}

export interface GoogleProfile { sub: string; email: string; emailVerified: boolean; name?: string }

export async function loginWithGoogle(p: GoogleProfile): Promise<Result<Account>> {
  if (!p.emailVerified) return fail('Your Google email is not verified.');
  const email = normalizeEmail(p.email);
  const byGoogle = await googleIds.get(p.sub);
  let acct = byGoogle ? await accounts.get(byGoogle.accountId) : null;
  if (!acct) {
    const claim = await emails.get(email);
    acct = claim ? await accounts.get(claim.accountId) : null;
    if (acct) {
      // A verified Google email matching an existing account links to it.
      acct = { ...acct, googleId: p.sub };
      await accounts.put(acct);
      await googleIds.put({ id: p.sub, accountId: acct.id });
    } else {
      const id = newId('u');
      if (!(await emails.putIfAbsent({ id: email, accountId: id }))) return fail('Please try again.');
      acct = { id, guest: false, name: cleanName(p.name) || email.split('@')[0], email, googleId: p.sub, techs: [], pwv: 1, createdAt: new Date().toISOString() };
      await accounts.put(acct);
      await googleIds.put({ id: p.sub, accountId: id });
    }
  }
  if (acct.suspended) return fail('This account is suspended.');
  return { ok: true, value: acct };
}

export async function updateProfile(id: string, patch: { name?: unknown; techs?: unknown }): Promise<Account | null> {
  const a = await accounts.get(id);
  if (!a) return null;
  const next = { ...a };
  if (patch.name !== undefined) next.name = cleanName(patch.name) || a.name;
  if (patch.techs !== undefined) next.techs = cleanTechs(patch.techs);
  await accounts.put(next);
  return next;
}

/** Suspends or restores a registered account. A suspended account cannot sign in and its open sessions stop working at once (see currentLearner). Guests are never suspended. */
export async function setSuspended(id: string, suspended: boolean): Promise<Account | null> {
  const a = await accounts.get(id);
  if (!a || a.guest) return null;
  const next = { ...a, suspended };
  await accounts.put(next);
  return next;
}

export async function deleteAccount(id: string) {
  const a = await accounts.get(id);
  if (!a) return;
  if (a.email) await emails.del(a.email);
  if (a.googleId) await googleIds.del(a.googleId);
  await deleteProgress(id);
  await deleteAttempts(id);
  await deleteCertificates(id);
  await accounts.del(id);
}

/** Returns a one-time token to email, or null if no password account has that address. Callers must respond identically either way. */
export async function createReset(emailRaw: unknown): Promise<{ token: string; email: string } | null> {
  const email = normalizeEmail(emailRaw);
  const claim = email ? await emails.get(email) : null;
  const acct = claim ? await accounts.get(claim.accountId) : null;
  if (!acct || acct.suspended) return null;
  const token = randomBytes(32).toString('base64url');
  // Only a hash of the token is stored, so a database leak does not expose usable reset links.
  await resets.put({ id: sha(token), accountId: acct.id, exp: Date.now() + RESET_MINUTES * 60_000 });
  return { token, email };
}

export async function resetPassword(token: unknown, password: unknown, now = Date.now()): Promise<Result<Account>> {
  const pwErr = validPassword(password);
  if (pwErr) return fail(pwErr);
  const rec = await resets.take(sha(String(token ?? '')));
  if (!rec || rec.exp < now) return fail('This reset link is invalid or has expired. Request a new one.');
  const a = await accounts.get(rec.accountId);
  if (!a) return fail('This reset link is invalid or has expired. Request a new one.');
  const next = { ...a, hash: hashPw(String(password)), pwv: a.pwv + 1 };
  await accounts.put(next);
  return { ok: true, value: next };
}
