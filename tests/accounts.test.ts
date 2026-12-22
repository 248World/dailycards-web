import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { accounts, clearAllMemory, createGuest, createReset, deleteAccount, loginWithGoogle, loginWithPassword, register, resetPassword, updateProfile } from '../lib/accounts/store.ts';
import { readSession, signSession } from '../lib/accounts/token.ts';
import { cleanName, cleanTechs, normalizeEmail, validEmail, validPassword } from '../lib/accounts/validate.ts';

const pw = 'correct-horse-battery';
beforeEach(() => clearAllMemory());

test('validation helpers', () => {
  assert.equal(normalizeEmail('  Ada@Example.COM '), 'ada@example.com');
  assert.equal(validEmail('ada@example.com'), true);
  for (const bad of ['', 'ada', 'ada@', '@x.com', 'a b@x.com']) assert.equal(validEmail(bad), false);
  assert.ok(validPassword('short')); assert.equal(validPassword(pw), null); assert.ok(validPassword('x'.repeat(201)));
  assert.equal(cleanName('<b>Ada</b>\n'), 'bAda/b'); // angle brackets and control characters are stripped
  assert.deepEqual(cleanTechs(['js', 'js', 'BAD ID', 'py', 5]), ['js', 'py', '5']);
});

test('register then log in, case-insensitively, never storing the plain password', async () => {
  const r = await register({ email: 'Ada@Example.com', password: pw, name: 'Ada' });
  assert.ok(r.ok); if (!r.ok) return;
  assert.equal(r.value.email, 'ada@example.com');
  assert.ok(!JSON.stringify(r.value).includes(pw));
  assert.ok((await loginWithPassword('ADA@example.com', pw)).ok);
});

test('wrong password and unknown email give the same error', async () => {
  await register({ email: 'ada@example.com', password: pw, name: 'Ada' });
  const a = await loginWithPassword('ada@example.com', 'wrong-password-123');
  const b = await loginWithPassword('nobody@example.com', pw);
  assert.deepEqual(a, b);
  assert.equal(a.ok, false);
});

test('duplicate email is rejected, even when two sign-ups race', async () => {
  const [x, y] = await Promise.all([
    register({ email: 'a@example.com', password: pw, name: 'A' }),
    register({ email: 'A@example.com', password: pw, name: 'B' }),
  ]);
  assert.equal([x, y].filter((r) => r.ok).length, 1);
});

test('weak passwords and bad emails are rejected', async () => {
  assert.equal((await register({ email: 'a@example.com', password: 'short', name: 'A' })).ok, false);
  assert.equal((await register({ email: 'nope', password: pw, name: 'A' })).ok, false);
});

test('guests are unprivileged and can be upgraded in place, keeping their id', async () => {
  const g = await createGuest();
  assert.equal(g.guest, true); assert.equal(g.email, undefined); assert.equal(g.hash, undefined);
  const r = await register({ email: 'g@example.com', password: pw, name: 'G' }, g.id);
  assert.ok(r.ok); if (!r.ok) return;
  assert.equal(r.value.id, g.id); assert.equal(r.value.guest, false);
  assert.equal((await accounts.all()).length, 1);
});

test('a registered account cannot be taken over by passing its id as a guest id', async () => {
  const a = await register({ email: 'a@example.com', password: pw, name: 'A' });
  assert.ok(a.ok); if (!a.ok) return;
  const b = await register({ email: 'b@example.com', password: pw, name: 'B' }, a.value.id);
  assert.ok(b.ok); if (!b.ok) return;
  assert.notEqual(b.value.id, a.value.id);
  assert.equal((await accounts.get(a.value.id))?.email, 'a@example.com');
});

test('session tokens: valid, tampered, expired, wrong secret', () => {
  const d = { sub: 'u_1', pwv: 1, exp: Date.now() + 10_000 };
  const t = signSession('secret', d);
  assert.equal(readSession('secret', t)?.sub, 'u_1');
  assert.equal(readSession('other', t), null);
  const [p, s] = t.split('.');
  const forged = Buffer.from(JSON.stringify({ ...d, sub: 'u_2' })).toString('base64url');
  assert.equal(readSession('secret', `${forged}.${s}`), null);
  assert.equal(readSession('secret', `${p}.x${s}`), null);
  assert.equal(readSession('secret', signSession('secret', { ...d, exp: Date.now() - 1 })), null);
  assert.equal(readSession('secret', 'garbage'), null);
});

test('password reset: single use, expires, ends old sessions, hides unknown emails', async () => {
  const a = await register({ email: 'a@example.com', password: pw, name: 'A' });
  assert.ok(a.ok); if (!a.ok) return;
  assert.equal(await createReset('nobody@example.com'), null);

  const r = await createReset('a@example.com');
  assert.ok(r);
  const done = await resetPassword(r!.token, 'a-brand-new-password');
  assert.ok(done.ok); if (!done.ok) return;
  assert.equal(done.value.pwv, a.value.pwv + 1); // older session tokens carry the old pwv and stop working
  assert.equal((await resetPassword(r!.token, 'another-new-password')).ok, false); // already used
  assert.equal((await loginWithPassword('a@example.com', pw)).ok, false);
  assert.ok((await loginWithPassword('a@example.com', 'a-brand-new-password')).ok);

  const r2 = await createReset('a@example.com');
  assert.equal((await resetPassword(r2!.token, 'yet-another-password', Date.now() + 61 * 60_000)).ok, false); // expired
  assert.equal((await resetPassword('made-up-token', 'yet-another-password')).ok, false);
  assert.equal((await resetPassword(r2!.token, 'short')).ok, false);
});

test('google sign-in: needs a verified email, creates then reuses, links to an existing account', async () => {
  assert.equal((await loginWithGoogle({ sub: '1', email: 'g@example.com', emailVerified: false })).ok, false);
  const first = await loginWithGoogle({ sub: '1', email: 'g@example.com', emailVerified: true, name: 'G' });
  const again = await loginWithGoogle({ sub: '1', email: 'g@example.com', emailVerified: true });
  assert.ok(first.ok && again.ok);
  if (first.ok && again.ok) assert.equal(first.value.id, again.value.id);

  const pwAcct = await register({ email: 'p@example.com', password: pw, name: 'P' });
  const linked = await loginWithGoogle({ sub: '2', email: 'P@example.com', emailVerified: true });
  assert.ok(pwAcct.ok && linked.ok);
  if (pwAcct.ok && linked.ok) assert.equal(linked.value.id, pwAcct.value.id);
});

test('profile updates only touch allowed fields, and delete frees the email', async () => {
  const a = await register({ email: 'a@example.com', password: pw, name: 'A' });
  assert.ok(a.ok); if (!a.ok) return;
  const u = await updateProfile(a.value.id, { name: 'Ada', techs: ['js'], hash: 'x', id: 'evil' } as never);
  assert.equal(u?.name, 'Ada'); assert.deepEqual(u?.techs, ['js']); assert.equal(u?.id, a.value.id); assert.equal(u?.hash, a.value.hash);
  await deleteAccount(a.value.id);
  assert.equal(await accounts.get(a.value.id), null);
  assert.ok((await register({ email: 'a@example.com', password: pw, name: 'New' })).ok);
});

test('suspended accounts cannot sign in', async () => {
  const a = await register({ email: 'a@example.com', password: pw, name: 'A' });
  assert.ok(a.ok); if (!a.ok) return;
  await accounts.put({ ...a.value, suspended: true });
  assert.equal((await loginWithPassword('a@example.com', pw)).ok, false);
});
