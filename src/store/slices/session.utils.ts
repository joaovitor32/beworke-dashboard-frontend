import type { PlatformRole } from '../services/auth/auth.types';

/** App-level profile used for shells, nav, ProfileGate and the profile cookie. */
export type AppProfile = 'ROOT' | 'PARTNER';

/**
 * Maps API `platformRole` to the business profiles from the challenge PDF.
 * USER → PARTNER; ROOT and ADMIN → ROOT (admin area).
 */
export function toAppProfile(platformRole: PlatformRole | undefined | null): AppProfile | null {
  if (!platformRole) return null;
  if (platformRole === 'USER') return 'PARTNER';
  return 'ROOT';
}

export function isRootProfile(platformRole: PlatformRole | undefined | null): boolean {
  return toAppProfile(platformRole) === 'ROOT';
}

export function isPartnerProfile(platformRole: PlatformRole | undefined | null): boolean {
  return toAppProfile(platformRole) === 'PARTNER';
}
