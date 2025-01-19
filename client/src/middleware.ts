import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
 
// Specify protected and public routes
const protectedRoutes = ['/chat']
const authRoutes = ['/login', '/register']
 
export default async function middleware(req: NextRequest) {
  // Based on NextJS docs: https://nextjs.org/docs/pages/building-your-application/authentication

  // Check if the current route is protected or public
  const path = req.nextUrl.pathname
  const isProtectedRoute = protectedRoutes.includes(path)
  const isAuthRoute = authRoutes.includes(path)
 
  // Get the session from the cookie
  const session = (await cookies()).get('session')?.value
 
  // Redirect to /login if the user is not authenticated
  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  // Redirect to / if the user is authenticated and trying to authenticate
  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL('/', req.nextUrl))
  }
 
  return NextResponse.next()
}
 
// Routes Middleware should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}