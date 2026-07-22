'use client';

import { Receipt } from '@gravity-ui/icons';

import { Card } from '@heroui/react';

import type { OrderDetail } from '@/data/orders';
import { formatCurrency } from '@/utils';

interface OrderDetailSummaryProps {
  order: OrderDetail;
}

export function OrderDetailSummary({ order }: OrderDetailSummaryProps) {
  return (
    <Card className="border-default-100 bg-background/50 border shadow-sm backdrop-blur-md">
      <Card.Header className="border-default-100 flex items-center gap-2 border-b px-6 py-4">
        <Receipt className="text-primary size-5" />
        <h2 className="text-base font-semibold">Order Summary</h2>
      </Card.Header>
      <Card.Content className="flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Subtotal</span>
          <span className="text-foreground font-medium">{formatCurrency(order.total)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Discount</span>
          <span className="text-success font-medium">$0.00</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Tax</span>
          <span className="text-foreground font-medium">$0.00</span>
        </div>

        <div className="bg-default-100 h-px w-full" />

        <div className="flex items-center justify-between">
          <span className="text-foreground font-bold">Total</span>
          <span className="text-primary text-xl font-bold">{formatCurrency(order.total)}</span>
        </div>
      </Card.Content>
    </Card>
  );
}
