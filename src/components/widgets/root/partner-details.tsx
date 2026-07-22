'use client';

import { useMemo, useState } from 'react';

import { Button } from '@heroui/react';

import {
  ConfirmationModal,
  EmptyState,
  FilterDropdown,
  LoadingSkeleton,
  MetricCard,
  StatusBadge,
} from '@/components/composites';
import { useAppDispatch } from '@/store/hooks';
import type { PartnerStatus } from '@/store/services';
import {
  deriveOrdersMetrics,
  filterOrdersByAffiliateUserId,
  useGetOrdersQuery,
  useGetPartnerByIdQuery,
  useUpdatePartnerStatusMutation,
} from '@/store/services';
import { pushFeedback } from '@/store/slices/feedback.slice';
import { formatCurrency } from '@/utils';

const STATUS_OPTIONS = [
  { label: 'Ativo', value: 'ACTIVE' },
  { label: 'Inativo', value: 'INACTIVE' },
  { label: 'Banido', value: 'BANNED' },
];

export type PartnerDetailsProps = {
  partnerId: string;
  onBack: () => void;
  ordersHref: string;
  getOrderDetailHref: (orderId: string) => string;
};

export function PartnerDetails({
  partnerId,
  onBack,
  ordersHref,
  getOrderDetailHref,
}: PartnerDetailsProps) {
  const dispatch = useAppDispatch();
  const { data: partner, isLoading, isError, refetch } = useGetPartnerByIdQuery(partnerId);
  const { data: ordersResponse } = useGetOrdersQuery({ page: 1, pageSize: 100 });
  const [updateStatus, { isLoading: isUpdating }] = useUpdatePartnerStatusMutation();
  const [nextStatus, setNextStatus] = useState<string>('ACTIVE');

  const partnerOrders = useMemo(() => {
    const orders = ordersResponse?.data ?? [];
    return filterOrdersByAffiliateUserId(orders, partnerId);
  }, [ordersResponse?.data, partnerId]);

  const metrics = useMemo(() => deriveOrdersMetrics(partnerOrders), [partnerOrders]);

  const handleConfirmStatus = async () => {
    if (!partner) return;
    try {
      await updateStatus({
        id: partner.id,
        status: nextStatus as PartnerStatus,
      }).unwrap();
      dispatch(pushFeedback({ type: 'success', message: 'Status atualizado com sucesso' }));
    } catch {
      dispatch(pushFeedback({ type: 'error', message: 'Não foi possível alterar o status' }));
    }
  };

  if (isLoading) {
    return <LoadingSkeleton rows={8} />;
  }

  if (isError || !partner) {
    return (
      <EmptyState
        actionLabel="Tentar novamente"
        description="O partner solicitado não foi encontrado."
        onAction={() => void refetch()}
        title="Partner não encontrado"
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button onPress={onBack} size="sm" variant="secondary">
          Voltar
        </Button>
        <StatusBadge status={partner.status} />
      </div>

      <section className="border-divider flex flex-col gap-3 rounded-xl border p-4">
        <h2 className="text-foreground text-lg font-semibold">Dados pessoais</h2>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-default-500 text-xs">Nome</dt>
            <dd className="text-foreground text-sm font-medium">{partner.name}</dd>
          </div>
          <div>
            <dt className="text-default-500 text-xs">E-mail</dt>
            <dd className="text-foreground text-sm font-medium">{partner.email}</dd>
          </div>
          <div>
            <dt className="text-default-500 text-xs">Código</dt>
            <dd className="text-foreground text-sm font-medium">{partner.code}</dd>
          </div>
          <div>
            <dt className="text-default-500 text-xs">Criado em</dt>
            <dd className="text-foreground text-sm font-medium">
              {new Intl.DateTimeFormat('pt-BR').format(new Date(partner.createdAt))}
            </dd>
          </div>
        </dl>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-foreground text-lg font-semibold">Métricas</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard title="Pedidos" value={String(metrics.totalOrders)} />
          <MetricCard title="Faturamento" value={formatCurrency(metrics.totalRevenue, 'BRL')} />
          <MetricCard title="Ticket médio" value={formatCurrency(metrics.averageTicket, 'BRL')} />
          <MetricCard title="Pagos" value={String(metrics.paidOrders)} />
        </div>
      </section>

      <section className="border-divider flex flex-col gap-3 rounded-xl border p-4">
        <h2 className="text-foreground text-lg font-semibold">Alterar status</h2>
        <div className="flex flex-wrap items-center gap-3">
          <FilterDropdown
            label="Novo status"
            onChange={setNextStatus}
            options={STATUS_OPTIONS}
            value={nextStatus}
          />
          <ConfirmationModal
            confirmLabel="Confirmar"
            description={`Confirma alterar o status de ${partner.name} para ${nextStatus}?`}
            isPending={isUpdating}
            onConfirm={() => void handleConfirmStatus()}
            title="Confirmar alteração"
            trigger={
              <Button aria-label="Abrir alteração de status" size="sm">
                Alterar Status
              </Button>
            }
          />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-foreground text-lg font-semibold">Pedidos do Partner</h2>
          <a className="text-sm font-medium underline-offset-2 hover:underline" href={ordersHref}>
            Ver todos
          </a>
        </div>
        {partnerOrders.length === 0 ? (
          <EmptyState
            description="Este partner ainda não possui pedidos vinculados."
            title="Nenhum pedido encontrado"
          />
        ) : (
          <ul className="border-divider divide-divider divide-y rounded-xl border">
            {partnerOrders.slice(0, 8).map((order) => (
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
