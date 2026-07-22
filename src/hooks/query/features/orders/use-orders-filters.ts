'use client';

import { useMemo } from 'react';

import { useDateFilter } from '../../filters/use-date-filter';
import { usePaginationFilter } from '../../filters/use-pagination-filter';
import { useSearchFilter } from '../../filters/use-search-filter';
import { useTabFilter } from '../../filters/use-tab-filter';
import { normalizeQueryRecord } from '../../shared/normalize-query';

export type OrdersQueryParams = {
  search?: string;
  status?: string;
  period?: string;
  startDate?: string;
  endDate?: string;
};

export function useOrdersFilters() {
  const searchFilter = useSearchFilter({ key: 'search', resetPageOnChange: true });
  const statusFilter = useTabFilter({ key: 'status', defaultTab: 'all', resetPageOnChange: true });
  const dateFilter = useDateFilter({ resetPageOnChange: true });
  const paginationFilter = usePaginationFilter({ page: 1, limit: 10, resetPageOnLimitChange: true });

  const queryParams = useMemo(
    (): OrdersQueryParams =>
      normalizeQueryRecord({
        search: searchFilter.search || undefined,
        status: statusFilter.tab || undefined,
        period: dateFilter.period || undefined,
        startDate: dateFilter.start || undefined,
        endDate: dateFilter.end || undefined,
      }) as OrdersQueryParams,
    [searchFilter.search, statusFilter.tab, dateFilter.period, dateFilter.start, dateFilter.end],
  );

  return {
    searchFilter,
    statusFilter,
    dateFilter,
    paginationFilter,
    queryParams,
  };
}
