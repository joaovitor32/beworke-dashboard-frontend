'use client';

import type { ReactNode } from 'react';

import { Spinner } from '@heroui/react';

import { useSession } from '@/providers/session-provider';
import { PartnerShell } from '@/templates/partner-shell';
import { RootShell } from '@/templates/root-shell';

export type AppShellProps = {
  children: ReactNode;
};

/**
 * Authenticated app shell — selects Root or Partner chrome by session profile.
 * Complementary to middleware (cookie) and ProfileGate (route allow-list):
 * different nav/chrome so PARTNER never sees ROOT admin links.
 */
export function AppShell({ children }: AppShellProps) {
  const { appProfile, isLoading, user } = useSession();

  if (isLoading && !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (appProfile === 'ROOT') {
    return <RootShell>{children}</RootShell>;
  }

  return <PartnerShell>{children}</PartnerShell>;
}
