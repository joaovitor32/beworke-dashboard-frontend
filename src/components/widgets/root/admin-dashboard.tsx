'use client';

import { useMemo } from 'react';

import Link from 'next/link';

import { EmptyState, LoadingSkeleton, MetricCard, MetricSkeleton, StatusBadge } from '@/components/composites';
import {
  deriveOrdersMetrics,
  useGetOrdersQuery,
  useGetPartnersQuery,
} from '@/store/services';
import { formatCurrency } from '@/utils';

import { InviteFlow } from './invite-flow';

export type AdminDashboardProps = {
  partnersHref: string;
  getPartnerDetailHref: (partnerId: string) => string;
};

export function AdminDashboard({ partnersHref, getPartnerDetailHref }: AdminDashboardProps) {
  const {
    data: partners,
    isLoading: partnersLoading,
    isError: partnersError,
    refetch: refetchPartners,
  } = useGetPartnersQuery({ page: 1, pageSize: 100 });
  const {
    data: ordersResponse,
    isLoading: ordersLoading,
    isError: ordersError,
    refetch: refetchOrders,
  } = useGetOrdersQuery({ page: 1, pageSize: 100 });

  const partnerStats = useMemo(() => {
    const list = partners ?? [];
    return {
      total: list.length,
      active: list.filter((item) => item.status === 'ACTIVE').length,
      inactive: list.filter((item) => item.status === 'INACTIVE').length,
      banned: list.filter((item) => item.status === 'BANNED').length,
      recent: [...list]
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
        .slice(0, 5),
    };
  }, [partners]);

  const orderMetrics = useMemo(
    () => deriveOrdersMetrics(ordersResponse?.data ?? []),
    [ordersResponse?.data],
  );

  if (partnersLoading || ordersLoading) {
    return (
      <div className="flex flex-col gap-4">
        <MetricSkeleton />
        <LoadingSkeleton rows={4} />
      </div>
    );
  }

  if (partnersError || ordersError) {
    return (
      <EmptyState
        actionLabel="Tentar novamente"
        description="Não foi possível carregar os indicadores."
        onAction={() => {
          void refetchPartners();
          void refetchOrders();
        }}
        title="Erro ao carregar dashboard"
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-foreground text-lg font-semibold">Visão administrativa</h2>
          <p className="text-default-500 text-sm">Indicadores derivados da API real</p>
        </div>
        <div className="flex gap-2">
          <InviteFlow />
          <Link
            className="bg-default-100 hover:bg-default-200 inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium"
            href={partnersHref}
          >
            Ver Partners
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Partners" value={String(partnerStats.total)} />
        <MetricCard
          description={`${partnerStats.inactive} inativos · ${partnerStats.banned} banidos`}
          title="Ativos"
          value={String(partnerStats.active)}
        />
        <MetricCard title="Pedidos" value={String(orderMetrics.totalOrders)} />
        <MetricCard
          title="Volume financeiro"
          value={formatCurrency(orderMetrics.totalRevenue, 'BRL')}
        />
      </div>

      <section className="flex flex-col gap-3">
        <h3 className="text-foreground font-semibold">Últimos partners cadastrados</h3>
        {partnerStats.recent.length === 0 ? (
          <EmptyState
            description="Gere um convite para começar."
            title="Nenhum Partner encontrado"
          >
            <InviteFlow />
          </EmptyState>
        ) : (
          <ul className="border-divider divide-divider divide-y rounded-xl border">
            {partnerStats.recent.map((partner) => (
              <li className="flex items-center justify-between gap-3 px-4 py-3" key={partner.id}>
                <div>
                  <p className="text-foreground text-sm font-medium">{partner.name}</p>
                  <p className="text-default-500 text-xs">{partner.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={partner.status} />
                  <Link
                    className="text-sm font-medium underline-offset-2 hover:underline"
                    href={getPartnerDetailHref(partner.id)}
                  >
                    Detalhes
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
