'use client';

import { Person } from '@gravity-ui/icons';

import { Avatar, Card } from '@heroui/react';

import type { OrderDetail } from '@/data/orders';

interface OrderDetailCustomerProps {
  order: OrderDetail;
}

export function OrderDetailCustomer({ order }: OrderDetailCustomerProps) {
  return (
    <Card className="border-default-100 bg-background/50 border shadow-sm backdrop-blur-md">
      <Card.Header className="border-default-100 flex items-center gap-2 border-b px-6 py-4">
        <Person className="text-primary size-5" />
        <h2 className="text-base font-semibold">Customer</h2>
      </Card.Header>
      <Card.Content className="flex flex-col gap-6 p-6">
        {/* Profile Row */}
        <div className="flex items-center gap-4">
          <Avatar className="border-default-100 size-14 border-2">
            <Avatar.Image alt={order.customer.name} src={order.customer.avatar} />
            <Avatar.Fallback>
              {order.customer.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </Avatar.Fallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-foreground text-base font-bold">{order.customer.name}</span>
            <span className="text-muted text-sm">{order.customer.email}</span>
          </div>
        </div>

        <div className="bg-default-100 h-px w-full" />

        {/* Shipping Details */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <span className="text-muted text-xs">Phone</span>
            <span className="text-foreground text-sm font-semibold">{order.shipping.phone}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted text-xs">Shipping Address</span>
            <span className="text-foreground text-sm leading-relaxed font-semibold">
              {order.shipping.address}
              <br />
              {order.shipping.city}, {order.shipping.state} {order.shipping.postalCode}
              <br />
              {order.shipping.country}
            </span>
          </div>
        </div>
      </Card.Content>
    </Card>
  );
}
