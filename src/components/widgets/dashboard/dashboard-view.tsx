'use client';

import { Spinner } from '@heroui/react';

import { useSession } from '@/providers/session-provider';
import { PartnerDashboard } from '@/widgets/partner';
import { AdminDashboard } from '@/widgets/root';

/**
 * Home dashboard — mounts ROOT admin widgets or PARTNER scoped widgets.
 * Separation is by which tree mounts, not by hiding buttons inside one tree.
 */
export function DashboardView() {
  const { appProfile, isLoading } = useSession();

  if (isLoading || !appProfile) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (appProfile === 'ROOT') {
    return (
      <AdminDashboard
        getPartnerDetailHref={(id) => `/partners/${id}`}
        partnersHref="/partners"
      />
    );
  }

  return (
    <PartnerDashboard
      getOrderDetailHref={(id) => `/order/${id}`}
      ordersHref="/orders"
    />
  );
}
