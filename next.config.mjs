const headers = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];

// Site-wide Content-Security-Policy, production only (the dev server needs eval). Inline scripts and styles stay allowed because Next.js
// and the theme script use them; everything else is limited to this site: no plugins, no framing, no other base URL, forms and
// requests only to ourselves. Lesson images may come from any https address. The code runner lives at /sandbox with its own policy.
const csp = [
  "default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: https:",
  "font-src 'self' data:", "connect-src 'self'", "frame-src 'self'", "worker-src 'self' blob:", "object-src 'none'",
  "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
].join('; ');
const prod = process.env.NODE_ENV === 'production';

/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      // Every page except the code runner gets the full set, including the CSP and clickjacking protection.
      { source: '/:path((?!sandbox$|preview$).*)', headers: [...headers, ...(prod ? [{ key: 'Content-Security-Policy', value: csp }] : [])] },
      // The code runner is only ever framed by this site.
      { source: '/:path(sandbox|preview)', headers: headers.filter((h) => h.key !== 'X-Frame-Options') },
      // The Python engine files never change for a given release, so browsers may keep them.
      { source: '/pyodide/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
      // Never cache admin or API responses in shared caches.
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
    ];
  },
};
