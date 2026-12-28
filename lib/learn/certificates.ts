// Certificates of completion. One per learner per course, created the first time a learner who has finished a course asks for it.
// The record keeps the name and course title as they were on the day, and has a random code anyone can use to check it is real.
import { randomInt } from 'node:crypto';
import { Collection } from '../db/kv.ts';

export type Certificate = { id: string; accountId: string; courseId: string; name: string; courseTitle: string; issuedAt: string };

const certs = new Collection<Certificate>('dc:certificates');
const byOwner = new Collection<{ id: string; code: string }>('dc:certificates-by-owner');

// No 0/O/1/I so a code read aloud or copied by hand is not mistaken.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const newCode = () => 'DC-' + Array.from({ length: 10 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('').replace(/(.{5})(.{5})/, '$1-$2');
export const validCode = (c: unknown): c is string => typeof c === 'string' && /^DC-[A-Z2-9]{5}-[A-Z2-9]{5}$/.test(c);

/** Returns the learner's certificate for the course, creating it on the first call. The caller has already checked the course is complete. */
export async function issueCertificate(accountId: string, name: string, courseId: string, courseTitle: string, now = new Date()): Promise<Certificate> {
  const key = `${accountId}:${courseId}`;
  const have = await byOwner.get(key);
  const existing = have ? await certs.get(have.code) : null;
  if (existing) return existing;
  const cert: Certificate = { id: newCode(), accountId, courseId, name: name.trim().slice(0, 80) || 'Learner', courseTitle, issuedAt: now.toISOString() };
  await certs.put(cert);
  await byOwner.put({ id: key, code: cert.id });
  return cert;
}

export const certificateByCode = async (code: string): Promise<Certificate | null> => (validCode(code) ? certs.get(code) : null);

export async function certificateFor(accountId: string, courseId: string): Promise<Certificate | null> {
  const have = await byOwner.get(`${accountId}:${courseId}`);
  return have ? certs.get(have.code) : null;
}

/** Deleting an account also deletes its certificates, since they carry the person's name. */
export async function deleteCertificates(accountId: string): Promise<void> {
  for (const c of (await certs.all()).filter((x) => x.accountId === accountId)) {
    await certs.del(c.id);
    await byOwner.del(`${c.accountId}:${c.courseId}`);
  }
}
