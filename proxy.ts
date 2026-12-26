import { NextResponse, type NextRequest } from 'next/server';
import { adminPath } from './lib/admin-path';

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|lighthouse|headless|curl|wget/i;
const notFound = (req: NextRequest) => NextResponse.rewrite(new URL('/not-found-page', req.url), { status: 404 });

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const secret = adminPath();

  // 1. Private admin route. The secret path is served by the internal /admin pages; the default path then looks like it does not exist.
  if (secret) {
    if (pathname === `/${secret}` || pathname.startsWith(`/${secret}/`)) {
      return NextResponse.rewrite(new URL(pathname.replace(`/${secret}`, '/admin') || '/admin', req.url));
    }
    if (pathname === '/admin' || pathname.startsWith('/admin/')) {
      console.warn('[security] blocked request to the default admin path');
      return notFound(req);
    }
  }
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return NextResponse.next();

  // 2. Entry screen. A first visit goes through the entry screen before the learning pages; bots and non-page requests are not redirected.
  const isPage = req.method === 'GET' && (req.headers.get('accept') ?? '').includes('text/html');
  const passed = req.cookies.has('dc_entry') || req.cookies.has('dc_learner');
  if (isPage && !passed && !BOT.test(req.headers.get('user-agent') ?? '') && !['/login', '/reset'].includes(pathname)) {
    const url = new URL('/login', req.url);
    if (pathname !== '/') url.searchParams.set('next', pathname + req.nextUrl.search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api/|_next/|favicon|icon-|manifest|robots|sitemap|sw\\.js|opengraph-image|.*\\..*).*)'],
};
