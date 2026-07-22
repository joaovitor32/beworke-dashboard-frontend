'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { Spinner } from '@heroui/react';

import { REDIRECT_FORBIDDEN_ROUTE } from '@/config/public-routes';
import { useSession } from '@/providers/session-provider';
import type { AppProfile } from '@/store/slices/session.slice';

type ProfileGateProps = {
  /** Profiles allowed to render `children` (e.g. `['ROOT']` for /partners). */
  allow: AppProfile[];
  children: ReactNode;
  redirectTo?: string;
};

/**
 * Layer 2 of ROOT/PARTNER separation (session profile).
 *
 * Middleware already blocks PARTNER on ROOT-only URL prefixes when the profile
 * cookie is present. This gate covers the client path: missing/stale cookie,
 * deep links after hydrate, and pages that must not mount ROOT-only widgets.
 */
export function ProfileGate({
  allow,
  children,
  redirectTo = REDIRECT_FORBIDDEN_ROUTE,
}: ProfileGateProps) {
  const router = useRouter();
  const { appProfile, isLoading } = useSession();

  const allowed = appProfile ? allow.includes(appProfile) : false;

  useEffect(() => {
    // Wait until session hydrate finishes and profile is known.
    // A null profile before restore must not be treated as forbidden (full reload race).
    if (isLoading || !appProfile) return;
    if (!allowed) {
      router.replace(redirectTo);
    }
  }, [allowed, appProfile, isLoading, redirectTo, router]);

  if (isLoading || !appProfile || !allowed) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return children;
}
