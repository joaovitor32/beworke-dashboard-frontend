'use client';

import { CircleCheck, CircleExclamation, Clock, Receipt } from '@gravity-ui/icons';

import { formatCurrency } from '@/utils';
import { KpiCard } from '@/widgets/shared';

import { useFilteredOrders } from './hooks/use-filtered-orders';

export function OrdersKpis() {
  const { stats, statusFilter } = useFilteredOrders();
  const currentStatus = statusFilter.tab;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        icon={Receipt}
        isActive={currentStatus === 'all'}
        onClick={() => statusFilter.setTab('all')}
        subtitle={`${stats.totalCount} ${stats.totalCount === 1 ? 'order' : 'orders'}`}
        title="Total Orders"
        value={formatCurrency(stats.totalAmount)}
        variant="primary"
      />
      <KpiCard
        icon={CircleCheck}
        isActive={currentStatus === 'Paid'}
        onClick={() => statusFilter.setTab(currentStatus === 'Paid' ? 'all' : 'Paid')}
        subtitle={`${stats.paidCount} ${stats.paidCount === 1 ? 'order' : 'orders'}`}
        title="Paid Revenue"
        value={formatCurrency(stats.paidAmount)}
        variant="success"
      />
      <KpiCard
        icon={Clock}
        isActive={currentStatus === 'Pending'}
        onClick={() => statusFilter.setTab(currentStatus === 'Pending' ? 'all' : 'Pending')}
        subtitle={`${stats.pendingCount} ${stats.pendingCount === 1 ? 'order' : 'orders'}`}
        title="Pending Amount"
        value={formatCurrency(stats.pendingAmount)}
        variant="warning"
      />
      <KpiCard
        icon={CircleExclamation}
        isActive={currentStatus === 'RefundedOrFailed'}
        onClick={() =>
          statusFilter.setTab(currentStatus === 'RefundedOrFailed' ? 'all' : 'RefundedOrFailed')
        }
        subtitle={`${stats.refundedFailedCount} ${stats.refundedFailedCount === 1 ? 'order' : 'orders'}`}
        title="Refunded / Failed"
        value={formatCurrency(stats.refundedFailedAmount)}
        variant="danger"
      />
    </div>
  );
}
