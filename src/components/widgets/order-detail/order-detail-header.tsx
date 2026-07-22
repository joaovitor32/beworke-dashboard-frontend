'use client';

import { ArrowLeft, Calendar, CircleCheck, CircleExclamation, Clock } from '@gravity-ui/icons';

import { Button, Chip } from '@heroui/react';

import { STATUS_COLORS } from '@/data/orders';
import type { OrderDetail } from '@/data/orders';

const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
};

function formatDate(iso: string): string {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', DATE_FORMAT_OPTIONS);
}

interface OrderDetailHeaderProps {
  order: OrderDetail;
  onBack: () => void;
}

export function OrderDetailHeader({ order, onBack }: OrderDetailHeaderProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <Button onPress={onBack} size="sm" variant="secondary">
          <ArrowLeft className="size-4" /> Back to Orders
        </Button>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary">
            Print Invoice
          </Button>
          <Button size="sm" variant="primary">
            Resend Receipt
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h1 className="text-foreground text-2xl font-bold tracking-tight">
              Order {order.orderId}
            </h1>
            <Chip className="font-semibold" color={STATUS_COLORS[order.status]} variant="soft">
              <span className="flex items-center gap-1">
                {order.status === 'Paid' && <CircleCheck className="size-3.5" />}
                {order.status === 'Pending' && <Clock className="size-3.5" />}
                {order.status !== 'Paid' && order.status !== 'Pending' && (
                  <CircleExclamation className="size-3.5" />
                )}
                {order.status}
              </span>
            </Chip>
          </div>
          <p className="text-muted flex items-center gap-1.5 text-sm">
            <Calendar className="size-4" /> Placed on {formatDate(order.date)}
          </p>
        </div>
      </div>
    </div>
  );
}
