import { test } from 'node:test';
import assert from 'node:assert/strict';
import { certificateByCode, certificateFor, deleteCertificates, issueCertificate, newCode, validCode } from '../lib/learn/certificates.ts';

test('codes have a fixed shape and are not guessable from each other', () => {
  const a = newCode(), b = newCode();
  assert.ok(validCode(a) && validCode(b));
  assert.notEqual(a, b);
  assert.equal(validCode('DC-0OO11-IIIII'), false);
  assert.equal(validCode('../etc'), false);
});

test('a certificate is issued once per learner and course, can be looked up by code, and is removed with the account', async () => {
  const when = new Date('2026-12-28T10:00:00Z');
  const a = await issueCertificate('acct-cert-1', '  Ada Lovelace ', 'js', 'JavaScript Fundamentals', when);
  const again = await issueCertificate('acct-cert-1', 'Someone Else', 'js', 'Renamed', new Date());
  assert.equal(again.id, a.id);
  assert.equal(again.name, 'Ada Lovelace');
  assert.equal(again.issuedAt, when.toISOString());
  assert.equal((await certificateByCode(a.id))?.courseTitle, 'JavaScript Fundamentals');
  assert.equal((await certificateFor('acct-cert-1', 'js'))?.id, a.id);
  assert.equal(await certificateByCode('DC-AAAAA-BBBBB'), null);
  const other = await issueCertificate('acct-cert-2', 'Grace', 'js', 'JavaScript Fundamentals');
  assert.notEqual(other.id, a.id);
  await deleteCertificates('acct-cert-1');
  assert.equal(await certificateByCode(a.id), null);
  assert.equal(await certificateFor('acct-cert-1', 'js'), null);
  assert.ok(await certificateByCode(other.id));
});
