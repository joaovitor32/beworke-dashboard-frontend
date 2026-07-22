import { describe, expect, it } from 'vitest';

import {
  filterOrdersByAffiliateUserId,
  isOrderOwnedByAffiliate,
} from './orders.metrics';
import type { ApiOrder } from './orders.types';

function makeOrder(id: string, affiliateUserId?: string): ApiOrder {
  return {
    id,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    orderNumber: id,
    checkoutUrl: null,
    paidAt: null,
    ip: null,
    userAgent: null,
    currency: 'BRL',
    type: 'UNIQUE',
    paymentMethod: 'PIX',
    producer: { valueGross: 1000, valueNet: 900, valueFee: 100 },
    affiliate: {
      valueGross: 1000,
      valueNet: 800,
      user: {
        id: affiliateUserId ?? 'other',
        name: 'Affiliate',
        email: 'a@test.com',
        phone: null,
        avatar: '',
      },
    },
    customer: { email: 'c@test.com', name: 'Customer', phone: null, address: null },
    utm: { campaign: null, content: null, medium: null, source: null, term: null },
    products: [],
  };
}

describe('partner order scope helpers', () => {
  it('filters to affiliate-linked orders only (no full-list fallback)', () => {
    const orders = [makeOrder('1', 'partner-1'), makeOrder('2', 'other'), makeOrder('3', 'partner-1')];
    const scoped = filterOrdersByAffiliateUserId(orders, 'partner-1');

    expect(scoped.map((o) => o.id)).toEqual(['1', '3']);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterOrdersByAffiliateUserId([makeOrder('1', 'other')], 'partner-1')).toEqual([]);
  });

  it('detects ownership for order detail gating', () => {
    expect(isOrderOwnedByAffiliate(makeOrder('1', 'partner-1'), 'partner-1')).toBe(true);
    expect(isOrderOwnedByAffiliate(makeOrder('1', 'other'), 'partner-1')).toBe(false);
  });
});
