/**
 * The public address of the site, used in emails and OAuth redirects.
 * Set NEXT_PUBLIC_SITE_URL (for example https://dailycards.varnexsolutions.com) so these links never depend on
 * the request's Host header, which an attacker can forge to poison password-reset emails.
 */
export function siteOrigin(req: Request): string {
  const fixed = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\/[^\s/]+$/.test(fixed)) return fixed;
  return new URL(req.url).origin;
}
