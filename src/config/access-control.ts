/**
 * Access-control map for ROOT vs PARTNER (challenge product profiles).
 *
 * Three layers work together — none alone is enough:
 * 1. Middleware (cookie)  → blocks PARTNER from ROOT-only URL prefixes at the edge
 * 2. ProfileGate (profile) → client route guard after session hydrate
 * 3. Query scope           → partner widgets only show affiliate-linked orders
 *
 * Real authorization still lives on the API (403). This file keeps the frontend
 * coherent so we do not rely on “hide the button” alone.
 */

/** URL prefixes only ROOT (admin) may open. Used by middleware + docs. */
export const ROOT_ONLY_PREFIXES = ['/partners'] as const;

/** Cookie values written next to the auth token after login / getSession. */
export const APP_PROFILE_COOKIE_VALUES = ['ROOT', 'PARTNER'] as const;

export type AppProfileCookieValue = (typeof APP_PROFILE_COOKIE_VALUES)[number];

export function isAppProfileCookieValue(value: string | undefined): value is AppProfileCookieValue {
  return value === 'ROOT' || value === 'PARTNER';
}
