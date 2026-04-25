import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE_NAME, verifyCookie } from '@/lib/auth';

const PUBLIC_EXACT = new Set([
  '/login',
  '/api/login',
  '/api/cron/poll',
  '/favicon.ico',
  // TEMP — Phase 4a primitives showcase. Phase 4c removes this when the
  // real /login page + (dashboard) route group land.
  '/',
]);

const PUBLIC_PREFIXES = ['/_next', '/static'];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (PUBLIC_EXACT.has(pathname)) return NextResponse.next();
  if (PUBLIC_PREFIXES.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  const token = req.cookies.get(COOKIE_NAME)?.value;
  const ok = await verifyCookie(token);
  if (ok) return NextResponse.next();

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const url = req.nextUrl.clone();
  url.pathname = '/login';
  if (pathname !== '/') url.searchParams.set('next', pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
