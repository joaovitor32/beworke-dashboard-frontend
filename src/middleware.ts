import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { appConfig } from '@/config/app-config';
import {
  AUTH_HOME_REDIRECT_PATHS,
  PUBLIC_PATHS,
  REDIRECT_FORBIDDEN_ROUTE,
  REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE,
  ROOT_ONLY_PREFIXES,
  matchesPath,
} from '@/config/public-routes';

/**
 * Next.js edge middleware — runs before each matched request.
 *
 * Layer 1 of ROOT/PARTNER separation (cookie):
 * - No token → private routes redirect to sign-in
 * - Token + PARTNER profile cookie on ROOT-only prefixes → /forbidden
 *
 * Token is not validated here (signature/expiry). Profile cookie is a UX/edge
 * hint set after login; ProfileGate still enforces after session hydrate.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(appConfig.token)?.value;
  const profile = request.cookies.get(appConfig.profile)?.value;

  // Unauthenticated user on a private route → sign-in (keep ?from= for return).
  if (!token && !matchesPath(pathname, PUBLIC_PATHS)) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE;
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Already authenticated on auth/invite pages → home.
  if (token && matchesPath(pathname, AUTH_HOME_REDIRECT_PATHS)) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // ROOT-only paths: block PARTNER at the edge (not just hide nav/buttons).
  // If the profile cookie is missing (first paint before session restore), allow
  // through — ProfileGate will redirect after hydrate.
  if (token && matchesPath(pathname, ROOT_ONLY_PREFIXES) && profile === 'PARTNER') {
    return NextResponse.redirect(new URL(REDIRECT_FORBIDDEN_ROUTE, request.url));
  }

  return NextResponse.next();
}

/** Skip static assets so the gate does not run on every image/CSS request. */
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
