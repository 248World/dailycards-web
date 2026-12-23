import { redis } from './redis.ts';

export type AuditEntry = { at: string; by: string; action: string; target: string };
const KEY = 'dc:audit';
const g = globalThis as unknown as { __dcaudit?: AuditEntry[] };
const mem: AuditEntry[] = (g.__dcaudit ??= []);

/** Append-only record of sensitive admin actions. Keeps the newest 1000 entries. */
export async function audit(by: string, action: string, target: string) {
  const e: AuditEntry = { at: new Date().toISOString(), by, action, target: target.slice(0, 200) };
  if (!redis) { mem.unshift(e); mem.length = Math.min(mem.length, 1000); return; }
  await redis.lpush(KEY, JSON.stringify(e));
  await redis.ltrim(KEY, 0, 999);
}

export async function recentAudit(n = 50): Promise<AuditEntry[]> {
  if (!redis) return mem.slice(0, n);
  const rows = await redis.lrange<AuditEntry | string>(KEY, 0, n - 1);
  return rows.map((r) => (typeof r === 'string' ? JSON.parse(r) : r));
}
