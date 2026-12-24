import { redis } from '../redis.ts';

/**
 * A typed collection of records keyed by id, stored as one Redis hash.
 * Falls back to process memory when Redis is not connected (local development and tests).
 * Every module reads and writes through this class, so the storage engine can be swapped later
 * (for example to Postgres) without touching business logic.
 */
export class Collection<T extends { id: string }> {
  // Memory fallback lives on globalThis so every route bundle in one server process shares it (Next can load a module more than once).
  private mem: Map<string, T>;
  readonly key: string;
  constructor(key: string) {
    this.key = key;
    const g = globalThis as unknown as { __dcmem?: Map<string, Map<string, unknown>> };
    const all = (g.__dcmem ??= new Map());
    if (!all.has(key)) all.set(key, new Map());
    this.mem = all.get(key) as Map<string, T>;
  }

  async all(): Promise<T[]> {
    if (!redis) return [...this.mem.values()];
    const h = await redis.hgetall<Record<string, T>>(this.key);
    return h ? Object.values(h) : [];
  }
  async get(id: string): Promise<T | null> {
    if (!redis) return this.mem.get(id) ?? null;
    return (await redis.hget<T>(this.key, id)) ?? null;
  }
  async put(item: T): Promise<void> {
    if (!redis) { this.mem.set(item.id, item); return; }
    await redis.hset(this.key, { [item.id]: item });
  }
  /** Atomic create: returns false if the id already exists. Used for unique claims such as email addresses. */
  async putIfAbsent(item: T): Promise<boolean> {
    if (!redis) { if (this.mem.has(item.id)) return false; this.mem.set(item.id, item); return true; }
    return (await redis.hsetnx(this.key, item.id, item)) === 1;
  }
  /** Atomic read-and-delete: only one caller ever receives the item. Used for single-use tokens. */
  async take(id: string): Promise<T | null> {
    if (!redis) { const v = this.mem.get(id) ?? null; this.mem.delete(id); return v; }
    const v = await redis.hget<T>(this.key, id);
    if (!v) return null;
    return (await redis.hdel(this.key, id)) === 1 ? v : null;
  }
  async del(id: string): Promise<void> {
    if (!redis) { this.mem.delete(id); return; }
    await redis.hdel(this.key, id);
  }
  /** Removes every record in the collection (used when an account is deleted). */
  async clear(): Promise<void> {
    if (!redis) { this.mem.clear(); return; }
    await redis.del(this.key);
  }
  async count(): Promise<number> {
    return redis ? await redis.hlen(this.key) : this.mem.size;
  }
  /** Test helper: memory mode only. */
  clearMemory() { this.mem.clear(); }
}
