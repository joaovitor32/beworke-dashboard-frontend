'use client';

import { useRouter } from 'next/navigation';

import {
  OrderDetailCustomer,
  OrderDetailHeader,
  OrderDetailItems,
  OrderDetailPayment,
  OrderDetailSummary,
  OrderNotFound,
  useOrderDetail,
} from '@/components/widgets/order-detail';

interface OrderDetailPageProps {
  orderId: string;
}

export function OrderDetailPage({ orderId }: OrderDetailPageProps) {
  const router = useRouter();
  const { order, copied, handleCopyTx, isLoading, isError } = useOrderDetail(orderId);
  const onBack = () => router.push('/orders');

  if (isLoading) {
    return (
      <div className="mx-auto flex max-w-7xl items-center justify-center px-5 py-20">
        <div className="bg-default-100/50 h-10 w-10 animate-pulse rounded-full" />
      </div>
    );
  }

  if (isError || !order) {
    return <OrderNotFound onBack={onBack} orderId={orderId} />;
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-4 pb-10">
      <OrderDetailHeader onBack={onBack} order={order} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <OrderDetailItems order={order} />
          <OrderDetailPayment copied={copied} onCopyTx={handleCopyTx} order={order} />
        </div>

        <div className="flex flex-col gap-6">
          <OrderDetailCustomer order={order} />
          <OrderDetailSummary order={order} />
        </div>
      </div>
    </div>
  );
}
