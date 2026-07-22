'use client';

import { Suspense } from 'react';

import { useRouter } from 'next/navigation';

import { Spinner } from '@heroui/react';

import { useSession } from '@/providers/session-provider';
import { OrdersKpis, OrdersTable } from '@/widgets/orders';
import { PartnerOrders } from '@/widgets/partner';

/** Orders route — ROOT sees full table; PARTNER gets affiliate-scoped list. */
export function OrdersRoutePage() {
  const router = useRouter();
  const { appProfile, isLoading } = useSession();

  if (isLoading || !appProfile) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (appProfile === 'PARTNER') {
    return <PartnerOrders onViewOrder={(orderId) => router.push(`/order/${orderId}`)} />;
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6">
      <Suspense
        fallback={<div className="bg-default-100/50 h-[120px] w-full animate-pulse rounded-xl" />}
      >
        <OrdersKpis />
      </Suspense>
      <Suspense
        fallback={<div className="bg-default-100/50 h-[400px] w-full animate-pulse rounded-xl" />}
      >
        <OrdersTable onViewOrder={(orderId) => router.push(`/order/${orderId}`)} />
      </Suspense>
    </div>
  );
}
