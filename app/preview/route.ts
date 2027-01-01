import { PREVIEW_HTML, WEB_PREVIEW_CSP } from '@/lib/learn/web-harness';

// The page behind the exercise preview. It is an empty shell that waits for the learner's page to be sent in. Like /sandbox it has its own
// response headers: an opaque origin (so it can never read this site's cookies or call its API), no network, no forms.
export function GET() {
  return new Response(PREVIEW_HTML, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'content-security-policy': WEB_PREVIEW_CSP,
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer',
      'cache-control': 'public, max-age=300',
    },
  });
}
