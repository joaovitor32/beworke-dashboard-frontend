'use client';

import { useMemo, useState } from 'react';

import type { SortDescriptor } from '@heroui/react';

import type { Order } from '@/data/orders';
import { useOrdersFilters } from '@/hooks/query';
import {
  filterOrdersByAffiliateUserId,
  transformApiOrders,
  useGetOrdersQuery,
} from '@/store/services';

type UseFilteredOrdersOptions = {
  /**
   * When set (PARTNER flow), keep only orders linked to this affiliate user.
   * ROOT leaves this undefined to see the full list returned by the API.
   */
  affiliateUserId?: string;
};

export function useFilteredOrders(options: UseFilteredOrdersOptions = {}) {
  const { affiliateUserId } = options;
  const { searchFilter, statusFilter, dateFilter, paginationFilter } = useOrdersFilters();
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'orderId',
    direction: 'ascending',
  });

  const search = searchFilter.search;
  const status = statusFilter.tab;
  const start = dateFilter.start;
  const end = dateFilter.end;
  const { page, limit, setPage } = paginationFilter;

  const { data, isLoading, isFetching, isError, error, refetch } = useGetOrdersQuery({
    page,
    pageSize: limit,
    ...(search ? { filter: search } : {}),
  });

  // Scope first (Layer 3), then map to UI models / local filters.
  const scopedApiOrders = useMemo(() => {
    const list = data?.data ?? [];
    if (!affiliateUserId) return list;
    return filterOrdersByAffiliateUserId(list, affiliateUserId);
  }, [affiliateUserId, data?.data]);

  const apiOrders = useMemo(() => transformApiOrders(scopedApiOrders), [scopedApiOrders]);

  const kpiBaseOrders = useMemo(() => {
    return apiOrders.filter((order) => {
      if (start && order.date < start) return false;
      if (end && order.date > end) return false;
      return true;
    });
  }, [apiOrders, start, end]);

  const filteredOrders = useMemo(() => {
    return kpiBaseOrders.filter((order) => {
      if (status && status !== 'all') {
        if (status === 'RefundedOrFailed') {
          return order.status === 'Refunded' || order.status === 'Failed';
        }
        return order.status.toLowerCase() === status.toLowerCase();
      }
      return true;
    });
  }, [kpiBaseOrders, status]);

  const sortedOrders = useMemo<Order[]>(() => {
    if (!sortDescriptor.column) return filteredOrders;
    const column = sortDescriptor.column as keyof Order;

    return [...filteredOrders].sort((a, b) => {
      const aVal = a[column];
      const bVal = b[column];
      const direction = sortDescriptor.direction === 'descending' ? -1 : 1;

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * direction;
      }

      if (column === 'customer') {
        return a.customer.name.localeCompare(b.customer.name) * direction;
      }

      return String(aVal).localeCompare(String(bVal)) * direction;
    });
  }, [filteredOrders, sortDescriptor]);

  const stats = useMemo(() => {
    // When scoped to a partner, totals come from the filtered set (API meta is global).
    const totalCount = affiliateUserId
      ? kpiBaseOrders.length
      : (data?.meta.total ?? kpiBaseOrders.length);
    const totalAmount = kpiBaseOrders.reduce((sum, o) => sum + o.total, 0);

    const paidOrders = kpiBaseOrders.filter((o) => o.status === 'Paid');
    const paidCount = paidOrders.length;
    const paidAmount = paidOrders.reduce((sum, o) => sum + o.total, 0);

    const pendingOrders = kpiBaseOrders.filter((o) => o.status === 'Pending');
    const pendingCount = pendingOrders.length;
    const pendingAmount = pendingOrders.reduce((sum, o) => sum + o.total, 0);

    const refundedFailedOrders = kpiBaseOrders.filter(
      (o) => o.status === 'Refunded' || o.status === 'Failed',
    );
    const refundedFailedCount = refundedFailedOrders.length;
    const refundedFailedAmount = refundedFailedOrders.reduce((sum, o) => sum + o.total, 0);

    return {
      totalCount,
      totalAmount,
      paidCount,
      paidAmount,
      pendingCount,
      pendingAmount,
      refundedFailedCount,
      refundedFailedAmount,
    };
  }, [affiliateUserId, data?.meta.total, kpiBaseOrders]);

  return {
    sortedOrders,
    stats,
    searchFilter,
    statusFilter,
    dateFilter,
    paginationFilter,
    sortDescriptor,
    setSortDescriptor,
    setPage,
    meta: affiliateUserId
      ? {
          page,
          pageSize: limit,
          total: sortedOrders.length,
          totalPages: Math.max(1, Math.ceil(sortedOrders.length / limit) || 1),
        }
      : data?.meta,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  };
}
