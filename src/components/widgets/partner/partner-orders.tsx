'use client';

import { Spinner } from '@heroui/react';

import { useSession } from '@/providers/session-provider';

import { OrdersTable } from '../orders/orders-table';

export type PartnerOrdersProps = {
  onViewOrder: (orderId: string) => void;
};

/**
 * Partner orders list — Layer 3 (query scope).
 * Reuses OrdersTable but passes affiliateUserId so the shared hook filters
 * to this partner only (API may still return a wider list).
 */
export function PartnerOrders({ onViewOrder }: PartnerOrdersProps) {
  const { user, isLoading } = useSession();

  if (isLoading || !user?.id) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return <OrdersTable affiliateUserId={user.id} onViewOrder={onViewOrder} />;
}
