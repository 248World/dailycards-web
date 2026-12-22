export const normalizeEmail = (s: unknown) => String(s ?? '').trim().toLowerCase().slice(0, 254);
export const validEmail = (e: string) => /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(e);
export const validPassword = (p: unknown): string | null => {
  const s = String(p ?? '');
  if (s.length < 10) return 'Password must be at least 10 characters.';
  if (s.length > 200) return 'Password is too long.';
  return null;
};
export const cleanName = (s: unknown) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 60);
export const cleanTechs = (v: unknown): string[] =>
  Array.isArray(v) ? Array.from(new Set(v.map(String).filter((t) => /^[a-z0-9-]{1,30}$/.test(t)))).slice(0, 12) : [];
