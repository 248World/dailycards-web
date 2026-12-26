import { timingSafeEqual } from 'crypto';
import { checkPw, hashPw } from './accounts/password';
import { redis } from './redis';
import { Role, User } from './types';

/** The bootstrap administrator's username comes from server configuration (ADMIN_USERNAME). 'owner' is only the legacy fallback for deployments that have not set it yet. It is never shown in the interface. */
export const ownerName = () => (process.env.ADMIN_USERNAME ?? '').trim().toLowerCase() || 'owner';

type Stored = User & { hash: string };
const KEY = 'dailycards:users';
const memory = new Map<string, Stored>();

const clean = (s: Stored): User => ({ username: s.username, role: s.role, createdAt: s.createdAt });

export async function getUser(username: string): Promise<User | null> {
  const s = redis ? await redis.hget<Stored>(KEY, username) : memory.get(username);
  return s ? clean(s) : null;
}

export async function listUsers(): Promise<User[]> {
  if (redis) {
    const h = await redis.hgetall<Record<string, Stored>>(KEY);
    return Object.values(h ?? {}).map(clean);
  }
  return [...memory.values()].map(clean);
}

export async function createUser(username: string, password: string, role: Role): Promise<string | null> {
  if (!/^[a-z0-9_.-]{3,24}$/.test(username)) return 'Username: 3 to 24 characters, lowercase letters, numbers, . _ -';
  if (username === ownerName()) return 'That username is reserved.';
  if (password.length < 10) return 'Password must be at least 10 characters.';
  if (await getUser(username)) return 'That username already exists.';
  const s: Stored = { username, role, createdAt: new Date().toISOString(), hash: hashPw(password) };
  if (redis) await redis.hset(KEY, { [username]: s });
  else memory.set(username, s);
  return null;
}

export async function deleteUser(username: string) {
  if (redis) await redis.hdel(KEY, username);
  else memory.delete(username);
}

// The bootstrap administrator uses the ADMIN_PASSWORD environment variable. Everyone else is stored hashed.
export async function verifyLogin(username: string, password: string): Promise<boolean> {
  if (username === ownerName()) {
    const env = process.env.ADMIN_PASSWORD ?? '';
    const a = Buffer.from(password);
    const b = Buffer.from(env);
    return env.length > 0 && a.length === b.length && timingSafeEqual(a, b);
  }
  const s = redis ? await redis.hget<Stored>(KEY, username) : memory.get(username);
  // Hash anyway when the user is unknown, so timing does not reveal which usernames exist.
  if (!s) { checkPw(password, hashPw('x')); return false; }
  return checkPw(password, s.hash);
}
