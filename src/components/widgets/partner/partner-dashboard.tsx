'use client';

import { EmptyState, LoadingSkeleton, MetricCard, MetricSkeleton } from '@/components/composites';
import { useSession } from '@/providers/session-provider';
import {
  deriveOrdersMetrics,
  filterOrdersByAffiliateUserId,
  useGetOrdersQuery,
} from '@/store/services';
import { formatCurrency } from '@/utils';

export type PartnerDashboardProps = {
  ordersHref: string;
  getOrderDetailHref: (orderId: string) => string;
};

/**
 * Partner home — Layer 3 (query scope).
 * Same GET /orders endpoint as ROOT; we filter to this user's affiliate orders
 * and never fall back to the unscoped list.
 */
export function PartnerDashboard({ ordersHref, getOrderDetailHref }: PartnerDashboardProps) {
  const { user } = useSession();
  const { data, isLoading, isError, refetch } = useGetOrdersQuery({ page: 1, pageSize: 50 });

  const userId = user?.id;
  const orders = data?.data ?? [];
  // Empty scoped list is correct when the partner has no linked orders.
  const myOrders = userId ? filterOrdersByAffiliateUserId(orders, userId) : [];

  const metrics = deriveOrdersMetrics(myOrders);
  const lastOrder = myOrders[0];

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <MetricSkeleton count={3} />
        <LoadingSkeleton rows={4} />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        actionLabel="Tentar novamente"
        onAction={() => void refetch()}
        title="Erro ao carregar seus dados"
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-foreground text-lg font-semibold">Olá, {user?.name ?? 'Partner'}</h2>
          <p className="text-default-500 text-sm">Resumo dos seus pedidos</p>
        </div>
        <a
          className="bg-default-100 hover:bg-default-200 inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium"
          href={ordersHref}
        >
          Ver todos os pedidos
        </a>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <MetricCard title="Meus pedidos" value={String(metrics.totalOrders)} />
        <MetricCard title="Total gasto / líquido" value={formatCurrency(metrics.totalRevenue, 'BRL')} />
        <MetricCard
          description={lastOrder ? `#${lastOrder.orderNumber}` : '—'}
          title="Último pedido"
          value={
            lastOrder
              ? new Intl.DateTimeFormat('pt-BR').format(new Date(lastOrder.createdAt))
              : '—'
          }
        />
      </div>

      <section className="flex flex-col gap-3">
        <h3 className="text-foreground font-semibold">Pedidos recentes</h3>
        {myOrders.length === 0 ? (
          <EmptyState
            description="Quando houver pedidos vinculados à sua conta, eles aparecerão aqui."
            title="Nenhum pedido encontrado"
          />
        ) : (
          <ul className="border-divider divide-divider divide-y rounded-xl border">
            {myOrders.slice(0, 5).map((order) => (
              <li className="flex items-center justify-between gap-3 px-4 py-3" key={order.id}>
                <div>
                  <p className="text-foreground text-sm font-medium">#{order.orderNumber}</p>
                  <p className="text-default-500 text-xs">{order.customer.name}</p>
                </div>
                <a
                  className="text-sm font-medium underline-offset-2 hover:underline"
                  href={getOrderDetailHref(order.id)}
                >
                  Detalhes
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
