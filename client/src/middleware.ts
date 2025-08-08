import { NextRequest, NextResponse } from 'next/server'
 
export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = req.cookies.get('session')?.value;

  // Protect everything under /chat
  if (pathname.startsWith('/chat')) {
    if (!session) {
      return NextResponse.redirect(new URL('/login', req.nextUrl));
    }
  }

  // If already logged in, block /login & /register
  if ((pathname === '/login' || pathname === '/register') && session) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  // Match everything except static assets and api routes
  matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'],
};
