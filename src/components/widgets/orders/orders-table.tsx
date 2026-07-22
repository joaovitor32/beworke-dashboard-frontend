'use client';

import { Calendar, ChevronDown, Funnel } from '@gravity-ui/icons';

import { Avatar, Button, Chip, Dropdown, Label, SearchField, Spinner, Table, cn } from '@heroui/react';

import { Pagination } from '@/components/composites/pagination/pagination';

import { STATUS_COLORS } from '@/data/orders';
import { formatCurrency } from '@/utils';

import { useFilteredOrders } from './hooks/use-filtered-orders';
import { OrdersRowActions } from './orders-row-actions';

const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', DATE_FORMAT_OPTIONS);
}

function SortableColumnHeader({
  children,
  sortDirection,
}: {
  children: React.ReactNode;
  sortDirection?: 'ascending' | 'descending' | 'none' | undefined;
}) {
  return (
    <span className="flex items-center gap-1">
      {children}
      {!!sortDirection && (
        <ChevronDown
          className={cn(
            'size-3.5 transform transition-transform duration-100 ease-out',
            sortDirection === 'ascending' ? 'rotate-180' : '',
          )}
        />
      )}
    </span>
  );
}

export type OrdersTableProps = {
  onViewOrder: (orderId: string) => void;
  /** PARTNER scope — when set, only affiliate-linked orders are listed. */
  affiliateUserId?: string;
};

export function OrdersTable({ onViewOrder, affiliateUserId }: OrdersTableProps) {
  const {
    sortedOrders,
    searchFilter,
    statusFilter,
    dateFilter,
    sortDescriptor,
    setSortDescriptor,
    paginationFilter,
    meta,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useFilteredOrders(affiliateUserId ? { affiliateUserId } : {});

  const search = searchFilter.inputValue;
  const status = statusFilter.tab ?? 'all';
  const period = dateFilter.period ?? 'all';

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <SearchField
          className="w-full sm:w-[240px]"
          name="orders-search"
          onChange={(val) => searchFilter.onInputChange(val)}
          value={search}
        >
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search orders..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>

        <Dropdown>
          <Button size="sm" variant="secondary">
            <Funnel className="size-4" />
            Status:{' '}
            {status === 'all'
              ? 'All'
              : status === 'RefundedOrFailed'
                ? 'Refunded / Failed'
                : status}
          </Button>
          <Dropdown.Popover>
            <Dropdown.Menu
              onAction={(key) => statusFilter.setTab(String(key))}
              selectedKeys={new Set([status])}
              selectionMode="single"
            >
              <Dropdown.Item id="all" textValue="All">
                <Label>All</Label>
              </Dropdown.Item>
              <Dropdown.Item id="Paid" textValue="Paid">
                <Label>Paid</Label>
              </Dropdown.Item>
              <Dropdown.Item id="Pending" textValue="Pending">
                <Label>Pending</Label>
              </Dropdown.Item>
              <Dropdown.Item id="Refunded" textValue="Refunded">
                <Label>Refunded</Label>
              </Dropdown.Item>
              <Dropdown.Item id="Failed" textValue="Failed">
                <Label>Failed</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>

        <Dropdown>
          <Button size="sm" variant="secondary">
            <Calendar className="size-4" />
            Date:{' '}
            {period === 'all'
              ? 'All time'
              : period === '7d'
                ? 'Last 7 days'
                : period === '30d'
                  ? 'Last 30 days'
                  : 'Last 90 days'}
          </Button>
          <Dropdown.Popover>
            <Dropdown.Menu
              onAction={(key) => {
                if (key === 'all') {
                  dateFilter.clearDateRange();
                } else {
                  dateFilter.setPeriod(String(key));
                }
              }}
              selectedKeys={new Set([period])}
              selectionMode="single"
            >
              <Dropdown.Item id="all" textValue="All time">
                <Label>All time</Label>
              </Dropdown.Item>
              <Dropdown.Item id="7d" textValue="Last 7 days">
                <Label>Last 7 days</Label>
              </Dropdown.Item>
              <Dropdown.Item id="30d" textValue="Last 30 days">
                <Label>Last 30 days</Label>
              </Dropdown.Item>
              <Dropdown.Item id="90d" textValue="Last 90 days">
                <Label>Last 90 days</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </div>

      {isError ? (
        <div className="border-danger-200 bg-danger-50 text-danger flex flex-col gap-3 rounded-xl border p-4 text-sm">
          <span>Failed to load orders.</span>
          <Button onPress={() => refetch()} size="sm" variant="secondary">
            Try again
          </Button>
        </div>
      ) : (
        <Table>
          <Table.ScrollContainer className="w-full">
            <Table.Content
              aria-label="Orders"
              className="min-w-[820px]"
              onSortChange={setSortDescriptor}
              sortDescriptor={sortDescriptor}
            >
              <Table.Header>
              <Table.Column allowsSorting id="orderId" isRowHeader>
                {({ sortDirection }) => (
                  <SortableColumnHeader sortDirection={sortDirection}>
                    Order ID
                  </SortableColumnHeader>
                )}
              </Table.Column>
              <Table.Column id="customer">Customer</Table.Column>
              <Table.Column allowsSorting id="status">
                {({ sortDirection }) => (
                  <SortableColumnHeader sortDirection={sortDirection}>Status</SortableColumnHeader>
                )}
              </Table.Column>
              <Table.Column allowsSorting id="total">
                {({ sortDirection }) => (
                  <SortableColumnHeader sortDirection={sortDirection}>Total</SortableColumnHeader>
                )}
              </Table.Column>
              <Table.Column allowsSorting id="date">
                {({ sortDirection }) => (
                  <SortableColumnHeader sortDirection={sortDirection}>Date</SortableColumnHeader>
                )}
              </Table.Column>
              <Table.Column id="actions">Actions</Table.Column>
            </Table.Header>
            <Table.Body items={isLoading ? [] : sortedOrders}>
              {(item) => (
                <Table.Row key={item.id}>
                  <Table.Cell>
                    <span className="text-foreground font-medium tabular-nums">{item.orderId}</span>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-8">
                        <Avatar.Image alt={item.customer.name} src={item.customer.avatar} />
                        <Avatar.Fallback>
                          {item.customer.name
                            .split(' ')
                            .map((part) => part[0])
                            .join('')}
                        </Avatar.Fallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-col">
                        <span className="text-foreground text-xs font-medium">
                          {item.customer.name}
                        </span>
                        <span className="text-muted text-xs">{item.customer.email}</span>
                      </div>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <Chip color={STATUS_COLORS[item.status]} size="sm" variant="soft">
                      {item.status}
                    </Chip>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-foreground font-semibold tabular-nums">
                      {formatCurrency(item.total, item.currency)}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-muted tabular-nums">{formatDate(item.date)}</span>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex justify-end">
                      <OrdersRowActions onView={onViewOrder} orderId={item.id} />
                    </div>
                  </Table.Cell>
                </Table.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
      )}

      {(isLoading || isFetching) && (
        <div className="flex justify-center py-4">
          <Spinner size="sm" />
        </div>
      )}

      {meta && meta.totalPages > 1 && (
        <Pagination
          onPageChange={paginationFilter.setPage}
          page={paginationFilter.page}
          pageSize={paginationFilter.limit}
          total={meta.total}
          totalPages={meta.totalPages}
        />
      )}
    </div>
  );
}
