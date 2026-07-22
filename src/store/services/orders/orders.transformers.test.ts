import { describe, expect, it } from 'vitest';

import type { ApiOrder } from './orders.types';
import { transformApiOrder, transformApiOrderDetail } from './orders.transformers';

const CREATED_AT = '2025-11-28T10:00:00.000Z';

const mockApiOrder: ApiOrder = {
  affiliate: {
    user: {
      avatar: 'https://example.com/avatar.jpg',
      email: 'affiliate@example.com',
      id: 'aff-1',
      name: 'Affiliate User',
      phone: null,
    },
    valueGross: 10000,
    valueNet: 9000,
  },
  checkoutUrl: null,
  createdAt: CREATED_AT,
  currency: 'BRL',
  customer: {
    address: {
      city: 'São Paulo',
      complement: null,
      createdAt: CREATED_AT,
      id: 'addr-1',
      neighborhood: 'Centro',
      number: '100',
      orderId: 'order-1',
      state: 'SP',
      street: 'Rua A',
      updatedAt: CREATED_AT,
      userId: null,
      zip: '01000-000',
    },
    email: 'customer@example.com',
    name: 'Customer Name',
    phone: '+5511999999999',
  },
  id: 'order-1',
  ip: null,
  orderNumber: 'ORD-48291',
  paidAt: '2025-11-28T12:00:00.000Z',
  paymentMethod: 'PIX',
  producer: {
    valueFee: 500,
    valueGross: 15000,
    valueNet: 14500,
  },
  products: [
    {
      createdAt: CREATED_AT,
      id: 'item-1',
      image: { url: 'https://example.com/product.jpg' },
      orderId: 'order-1',
      productId: 'prod-1',
      updatedAt: CREATED_AT,
    },
  ],
  type: 'UNIQUE',
  updatedAt: '2025-11-28T12:00:00.000Z',
  userAgent: null,
  utm: {
    campaign: null,
    content: null,
    medium: null,
    source: null,
    term: null,
  },
};

describe('orders transformers', () => {
  it('transforms API order values from cents to currency units', () => {
    const order = transformApiOrder(mockApiOrder);

    expect(order.orderId).toBe('#ORD-48291');
    expect(order.status).toBe('Paid');
    expect(order.total).toBe(150);
    expect(order.customer.name).toBe('Customer Name');
  });

  it('builds order detail with payment and shipping data', () => {
    const detail = transformApiOrderDetail(mockApiOrder);

    expect(detail.payment.method).toBe('PIX');
    expect(detail.payment.transactionId).toBe('order-1');
    expect(detail.shipping.city).toBe('São Paulo');
    expect(detail.products).toHaveLength(1);
  });
});
