// Next.js 16 Turbopack resolves src/proxy.ts as the middleware entry point.
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';

const isDevAuthBypass = process.env.NEXT_PUBLIC_DEV_AUTH_BYPASS === 'true';

const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/api/menus(.*)',
  '/api/tables(.*)',
  '/api/orders(.*)',
  '/api/organizations(.*)',
  '/api/analytics(.*)',
  '/api/billing(.*)',
]);

const clerkProxy = clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    auth.protect();
  }
});

export default function proxy(req: NextRequest, event: NextFetchEvent) {
  if (isDevAuthBypass) {
    return NextResponse.next();
  }

  return clerkProxy(req, event);
}

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
