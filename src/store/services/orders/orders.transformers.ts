import type { Order, OrderDetail, OrderDetailProduct, OrderStatus } from '@/data/orders';
import { centsToUnits } from '@/utils';

import type { ApiOrder, ApiPaymentMethod } from './orders.types';

const PAYMENT_METHOD_LABELS: Record<ApiPaymentMethod, string> = {
  BOLETO: 'Boleto',
  CREDIT_CARD: 'Credit Card',
  DEBIT_CARD: 'Debit Card',
  PIX: 'PIX',
};

const DEFAULT_AVATAR =
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue-light.jpg';

function deriveOrderStatus(order: ApiOrder): OrderStatus {
  if (order.paidAt) {
    return 'Paid';
  }

  return 'Pending';
}

function formatOrderNumber(orderNumber: string): string {
  return orderNumber.startsWith('#') ? orderNumber : `#${orderNumber}`;
}

function formatAddress(address: ApiOrder['customer']['address']): {
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
} {
  if (!address) {
    return {
      address: '—',
      city: '—',
      state: '—',
      postalCode: '—',
      country: '—',
      phone: '—',
    };
  }

  const streetLine = [address.street, address.number, address.complement].filter(Boolean).join(', ');

  return {
    address: streetLine,
    city: address.city,
    state: address.state,
    postalCode: address.zip,
    country: 'Brazil',
    phone: '—',
  };
}

function transformOrderProducts(order: ApiOrder): OrderDetailProduct[] {
  const productCount = Math.max(order.products.length, 1);
  const unitPrice = centsToUnits(order.producer.valueGross) / productCount;

  return order.products.map((product) => ({
    category: 'Product',
    id: product.id,
    image: product.image.url,
    name: product.productId,
    price: unitPrice,
    quantity: 1,
    sku: product.productId,
  }));
}

export function transformApiOrder(order: ApiOrder): Order {
  return {
    currency: order.currency,
    customer: {
      avatar: order.affiliate?.user?.avatar || DEFAULT_AVATAR,
      email: order.customer.email,
      name: order.customer.name,
    },
    date: (order.paidAt ?? order.createdAt).slice(0, 10),
    id: order.id,
    orderId: formatOrderNumber(order.orderNumber),
    status: deriveOrderStatus(order),
    total: centsToUnits(order.producer.valueGross),
  };
}

export function transformApiOrderDetail(order: ApiOrder): OrderDetail {
  const shipping = formatAddress(order.customer.address);

  return {
    ...transformApiOrder(order),
    date: order.paidAt ?? order.createdAt,
    payment: {
      billingEmail: order.customer.email,
      gateway: 'API Gateway',
      method: PAYMENT_METHOD_LABELS[order.paymentMethod] ?? order.paymentMethod,
      transactionId: order.id,
    },
    products: transformOrderProducts(order),
    shipping: {
      ...shipping,
      phone: order.customer.phone ?? shipping.phone,
    },
  };
}

export function transformApiOrders(orders: ApiOrder[]): Order[] {
  return orders.map(transformApiOrder);
}
