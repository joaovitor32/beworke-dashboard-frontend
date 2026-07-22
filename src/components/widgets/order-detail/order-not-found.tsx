'use client';

import { ArrowLeft, CircleExclamation } from '@gravity-ui/icons';

import { Button } from '@heroui/react';

interface OrderNotFoundProps {
  orderId: string;
  onBack: () => void;
}

export function OrderNotFound({ orderId, onBack }: OrderNotFoundProps) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-5 py-20 text-center">
      <CircleExclamation className="text-danger size-12" />
      <h1 className="text-2xl font-bold">Order Not Found</h1>
      <p className="text-muted max-w-md text-sm">
        The order with ID &quot;{orderId}&quot; could not be found. It may have been deleted or the
        ID is incorrect.
      </p>
      <Button onPress={onBack} variant="secondary">
        <ArrowLeft className="size-4" /> Back to Orders
      </Button>
    </div>
  );
}
