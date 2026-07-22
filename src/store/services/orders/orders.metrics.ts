import { centsToUnits } from '@/utils/currency';

import type { ApiOrder } from './orders.types';

export type DerivedOrdersMetrics = {
  totalOrders: number;
  totalRevenue: number;
  averageTicket: number;
  paidOrders: number;
};

/** Derives aggregate metrics (total, revenue, average ticket, paid) from the orders list
 * used by the dashboard when no dedicated metrics endpoint exists. */
export function deriveOrdersMetrics(orders: ApiOrder[]): DerivedOrdersMetrics {
  const totalOrders = orders.length;
  const revenueCents = orders.reduce((sum, order) => sum + (order.affiliate?.valueNet ?? 0), 0);
  const totalRevenue = centsToUnits(revenueCents);
  const paidOrders = orders.filter((order) => Boolean(order.paidAt)).length;
  const averageTicket = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  return {
    totalOrders,
    totalRevenue,
    averageTicket,
    paidOrders,
  };
}

/**
 * Layer 3 helper — keep only orders linked to this affiliate user.
 * Never fall back to the full list: empty means “no scoped data”, not “show all”.
 */
export function filterOrdersByAffiliateUserId(orders: ApiOrder[], userId: string): ApiOrder[] {
  return orders.filter((order) => order.affiliate?.user?.id === userId);
}

/** True when the order belongs to this partner (affiliate user id). */
export function isOrderOwnedByAffiliate(order: ApiOrder, userId: string): boolean {
  return order.affiliate?.user?.id === userId;
}
