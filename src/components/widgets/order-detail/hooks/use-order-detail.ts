'use client';

import { useMemo, useState } from 'react';

import { useSession } from '@/providers/session-provider';
import {
  isOrderOwnedByAffiliate,
  transformApiOrderDetail,
  useGetOrderByIdQuery,
} from '@/store/services';

/**
 * Order detail hook — Layer 3 for single-order access.
 * PARTNER only sees the detail when the order is linked to their affiliate user.
 */
export function useOrderDetail(orderId: string) {
  const { user, appProfile } = useSession();
  const [copied, setCopied] = useState(false);

  const { data, isLoading, isError } = useGetOrderByIdQuery(orderId);

  const order = useMemo(() => {
    if (!data) return null;

    // Do not render another partner's (or unscoped) order for PARTNER profiles.
    if (appProfile === 'PARTNER' && user?.id && !isOrderOwnedByAffiliate(data, user.id)) {
      return null;
    }

    return transformApiOrderDetail(data);
  }, [appProfile, data, user?.id]);

  const handleCopyTx = () => {
    if (!order) return;
    navigator.clipboard.writeText(order.payment.transactionId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return {
    order,
    copied,
    handleCopyTx,
    isLoading,
    // Treat out-of-scope partner access like a missing order (OrderNotFound UI).
    isError: isError || (Boolean(data) && !order && appProfile === 'PARTNER'),
  };
}
