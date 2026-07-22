import cookies from 'js-cookie';

import { appConfig } from '@/config/app-config';
import { isAppProfileCookieValue } from '@/config/access-control';
import type { AppProfileCookieValue } from '@/config/access-control';

const COOKIE_OPTIONS = {
  expires: 7,
  path: '/',
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
};

/** Reads the auth token cookie used by base-query prepareHeaders (Authorization Bearer). */
export function getAuthCookie(): string | undefined {
  return cookies.get(appConfig.token);
}

/** Persists the token after sign-in / getSession so subsequent API calls can authenticate. */
export function setAuthCookie(token: string): void {
  cookies.set(appConfig.token, token, COOKIE_OPTIONS);
}

/**
 * Reads the app profile cookie (ROOT | PARTNER).
 * Middleware uses this to block ROOT-only routes before React hydrates.
 */
export function getProfileCookie(): AppProfileCookieValue | undefined {
  const value = cookies.get(appConfig.profile);
  return isAppProfileCookieValue(value) ? value : undefined;
}

/** Writes the product profile next to the auth token (login / session restore). */
export function setProfileCookie(profile: AppProfileCookieValue): void {
  cookies.set(appConfig.profile, profile, COOKIE_OPTIONS);
}

/**
 * Clears auth + profile cookies together.
 * Call on sign-out and 401 so middleware does not keep a stale ROOT/PARTNER hint.
 */
export function removeAuthCookie(): void {
  cookies.remove(appConfig.token, { path: '/' });
  cookies.remove(appConfig.profile, { path: '/' });
}
