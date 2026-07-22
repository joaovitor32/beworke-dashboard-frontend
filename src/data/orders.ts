export type OrderStatus = 'Paid' | 'Pending' | 'Refunded' | 'Failed';

export type Order = {
  id: string;
  orderId: string;
  customer: {
    name: string;
    email: string;
    avatar: string;
  };
  status: OrderStatus;
  total: number;
  currency: string;
  date: string;
};

export const STATUS_COLORS: Record<OrderStatus, 'success' | 'warning' | 'default' | 'danger'> = {
  Failed: 'danger',
  Paid: 'success',
  Pending: 'warning',
  Refunded: 'default',
};

export interface OrderDetailProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderDetail extends Omit<Order, 'date'> {
  date: string;
  payment: {
    method: string;
    transactionId: string;
    gateway: string;
    billingEmail: string;
  };
  shipping: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  products: OrderDetailProduct[];
}
