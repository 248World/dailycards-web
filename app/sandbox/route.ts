import { SANDBOX_HTML } from '@/lib/learn/sandbox';

// The code runner's page. It has its own response headers because it is the one page that must evaluate code (unsafe-eval),
// which the rest of the site does not allow. The "sandbox" directive gives it an opaque origin even if someone opens it directly,
// so it can never read this site's cookies or storage or call its API as a learner. It cannot make network requests (default-src 'none').
export function GET() {
  return new Response(SANDBOX_HTML, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'content-security-policy': "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob:; worker-src blob:; frame-ancestors 'self'",
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer',
      'cache-control': 'public, max-age=300',
    },
  });
}
