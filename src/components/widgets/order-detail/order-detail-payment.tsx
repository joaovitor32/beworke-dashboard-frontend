'use client';

import { Check, Copy, CreditCard, Envelope } from '@gravity-ui/icons';

import { Button, Card } from '@heroui/react';

import type { OrderDetail } from '@/data/orders';

interface OrderDetailPaymentProps {
  order: OrderDetail;
  copied: boolean;
  onCopyTx: () => void;
}

export function OrderDetailPayment({ order, copied, onCopyTx }: OrderDetailPaymentProps) {
  return (
    <Card className="border-default-100 bg-background/50 border shadow-sm backdrop-blur-md">
      <Card.Header className="border-default-100 flex items-center gap-2 border-b px-6 py-4">
        <CreditCard className="text-primary size-5" />
        <h2 className="text-base font-semibold">Payment Details</h2>
      </Card.Header>
      <Card.Content className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <span className="text-muted text-xs">Payment Method</span>
            <span className="text-foreground flex items-center gap-2 text-sm font-semibold">
              <CreditCard className="text-default-500 size-4" />
              {order.payment.method}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted text-xs">Billing Email</span>
            <span className="text-foreground flex items-center gap-2 text-sm font-semibold">
              <Envelope className="text-default-500 size-4" />
              {order.payment.billingEmail}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <span className="text-muted text-xs">Transaction ID</span>
            <span className="text-foreground flex items-center gap-2 font-mono text-sm font-semibold">
              {order.payment.transactionId}
              <Button
                className="size-6 min-w-6"
                isIconOnly
                onPress={onCopyTx}
                size="sm"
                variant="tertiary"
              >
                {copied ? (
                  <Check className="text-success animate-in fade-in zoom-in-50 size-3.5" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </Button>
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted text-xs">Gateway</span>
            <span className="text-foreground text-sm font-semibold">{order.payment.gateway}</span>
          </div>
        </div>
      </Card.Content>
    </Card>
  );
}
