import { NextResponse, type NextRequest } from 'next/server';
import { adminPath } from './lib/admin-path';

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

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api/|_next/|favicon|icon-|manifest|robots|sitemap|sw\\.js|opengraph-image|.*\\..*).*)'],
};
