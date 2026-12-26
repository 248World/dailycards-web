// The private admin route lives only in server configuration (ADMIN_PATH). Nothing in the client bundle knows it.
// It is an extra layer of obscurity, not the security boundary: every admin page and API still needs a signed admin session.
export function adminPath(): string | null {
  const v = (process.env.ADMIN_PATH ?? '').trim().replace(/^\/+|\/+$/g, '');
  if (!v) return null;
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(v) || ['admin', 'api', 'login', 'learn', 'cards'].includes(v)) {
    console.error('ADMIN_PATH is invalid (use 8-64 letters, digits, - or _). Falling back to the default admin route.');
    return null;
  }
  return v;
}
