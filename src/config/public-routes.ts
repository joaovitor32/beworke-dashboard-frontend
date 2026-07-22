import { ROOT_ONLY_PREFIXES } from './access-control';

/** Default destination when the user is not authenticated. */
export const REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE = '/auth/sign-in';

/** Destination when the profile lacks permission (middleware + ProfileGate). */
export const REDIRECT_FORBIDDEN_ROUTE = '/forbidden';

/**
 * Routes accessible without an auth cookie.
 * Used by the Next.js middleware and SessionProvider.
 */
export const PUBLIC_PATHS = [
  REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE,
  '/auth/sign-up',
  '/auth/sign-out',
  '/auth/recover-password',
  '/auth/forgot-password',
  '/invite',
  REDIRECT_FORBIDDEN_ROUTE,
] as const;

/**
 * Public routes that bounce authenticated users to `/`
 * (avoids staying on sign-in/sign-up while logged in).
 * `/forbidden` is intentionally excluded — authenticated users may see it.
 */
export const AUTH_HOME_REDIRECT_PATHS = [
  REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE,
  '/auth/sign-up',
  '/auth/sign-out',
  '/auth/recover-password',
  '/auth/forgot-password',
  '/invite',
] as const;

/** Re-export for middleware — admin partner management lives under these prefixes. */
export { ROOT_ONLY_PREFIXES };

/** Exact match or prefix (`/invite` also covers `/invite/abc`). */
export function matchesPath(pathname: string, paths: readonly string[]): boolean {
  return paths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}
