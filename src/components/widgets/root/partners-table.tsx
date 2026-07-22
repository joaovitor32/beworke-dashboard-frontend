'use client';

import { useCallback, useMemo, useState } from 'react';

import { Table } from '@heroui/react';

import {
  EmptyState,
  FilterDropdown,
  LoadingSkeleton,
  PaginationControls,
  SearchInput,
  StatusBadge,
} from '@/components/composites';
import type { Partner, PartnerStatus } from '@/store/services';
import { useGetPartnersQuery } from '@/store/services';

import { InviteFlow } from './invite-flow';

const STATUS_OPTIONS = [
  { label: 'Todos', value: 'ALL' },
  { label: 'Ativo', value: 'ACTIVE' },
  { label: 'Inativo', value: 'INACTIVE' },
  { label: 'Banido', value: 'BANNED' },
];

const PAGE_SIZE = 10;

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(value));
}

export type PartnersTableProps = {
  getPartnerDetailHref: (partnerId: string) => string;
};

export function PartnersTable({ getPartnerDetailHref }: PartnersTableProps) {
  const { data, isLoading, isError, refetch, isFetching } = useGetPartnersQuery({
    page: 1,
    pageSize: 100,
  });
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [page, setPage] = useState(1);

  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const filtered = useMemo(() => {
    const partners = data ?? [];
    const term = search.trim().toLowerCase();

    return partners.filter((partner) => {
      const matchesStatus = status === 'ALL' || partner.status === (status as PartnerStatus);
      const matchesSearch =
        !term ||
        partner.name.toLowerCase().includes(term) ||
        partner.email.toLowerCase().includes(term) ||
        partner.code.toLowerCase().includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [data, search, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (isLoading) {
    return <LoadingSkeleton rows={6} />;
  }

  if (isError) {
    return (
      <EmptyState
        actionLabel="Tentar novamente"
        description="Não foi possível carregar a lista de partners."
        onAction={() => void refetch()}
        title="Erro ao carregar Partners"
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            aria-label="Buscar partners"
            onChange={handleSearch}
            placeholder="Nome, e-mail ou código"
          />
          <FilterDropdown
            label="Status"
            onChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
            options={STATUS_OPTIONS}
            value={status}
          />
        </div>
        <InviteFlow />
      </div>

      {pageItems.length === 0 ? (
        <EmptyState
          actionLabel="Convidar Partner"
          description="Ajuste os filtros ou gere um novo convite."
          title="Nenhum Partner encontrado"
        >
          <InviteFlow />
        </EmptyState>
      ) : (
        <>
          <div className="border-divider hidden overflow-x-auto rounded-xl border md:block">
            <Table>
              <Table.ScrollContainer>
                <Table.Content aria-label="Lista de partners">
                  <Table.Header>
                    <Table.Column isRowHeader>Nome</Table.Column>
                    <Table.Column>E-mail</Table.Column>
                    <Table.Column>Código</Table.Column>
                    <Table.Column>Status</Table.Column>
                    <Table.Column>Criado em</Table.Column>
                    <Table.Column>Ações</Table.Column>
                  </Table.Header>
                  <Table.Body>
                    {pageItems.map((partner) => (
                      <PartnerRow
                        getPartnerDetailHref={getPartnerDetailHref}
                        key={partner.id}
                        partner={partner}
                      />
                    ))}
                  </Table.Body>
                </Table.Content>
              </Table.ScrollContainer>
            </Table>
          </div>

          <div className="flex flex-col gap-3 md:hidden">
            {pageItems.map((partner) => (
              <article
                className="border-divider flex flex-col gap-2 rounded-xl border p-4"
                key={partner.id}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-foreground font-medium">{partner.name}</h3>
                    <p className="text-default-500 text-sm">{partner.email}</p>
                  </div>
                  <StatusBadge status={partner.status} />
                </div>
                <p className="text-default-500 text-xs">
                  Código {partner.code} · {formatDate(partner.createdAt)}
                </p>
                <a
                  className="bg-default-100 hover:bg-default-200 inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium"
                  href={getPartnerDetailHref(partner.id)}
                >
                  Ver detalhes
                </a>
              </article>
            ))}
          </div>

          <PaginationControls
            isDisabled={isFetching}
            onNext={() => setPage((current) => Math.min(totalPages, current + 1))}
            onPrevious={() => setPage((current) => Math.max(1, current - 1))}
            page={page}
            totalPages={totalPages}
          />
        </>
      )}
    </div>
  );
}

function PartnerRow({
  partner,
  getPartnerDetailHref,
}: {
  partner: Partner;
  getPartnerDetailHref: (partnerId: string) => string;
}) {
  return (
    <Table.Row id={partner.id}>
      <Table.Cell>{partner.name}</Table.Cell>
      <Table.Cell>{partner.email}</Table.Cell>
      <Table.Cell>{partner.code}</Table.Cell>
      <Table.Cell>
        <StatusBadge status={partner.status} />
      </Table.Cell>
      <Table.Cell>{formatDate(partner.createdAt)}</Table.Cell>
      <Table.Cell>
        <a
          className="text-sm font-medium underline-offset-2 hover:underline"
          href={getPartnerDetailHref(partner.id)}
        >
          Ver detalhes
        </a>
      </Table.Cell>
    </Table.Row>
  );
}
