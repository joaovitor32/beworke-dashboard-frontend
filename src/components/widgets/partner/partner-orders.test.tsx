import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

import { PartnerOrders } from './partner-orders';

vi.mock('@/providers/session-provider', () => ({
  useSession: () => ({
    user: { id: 'partner-1', name: 'Partner' },
    isLoading: false,
    appProfile: 'PARTNER',
  }),
}));

vi.mock('../orders/orders-table', () => ({
  OrdersTable: ({ affiliateUserId }: { affiliateUserId?: string }) => (
    <div>Orders table mock {affiliateUserId}</div>
  ),
}));

describe('PartnerOrders', () => {
  it('passa o affiliateUserId do partner para a tabela (escopo de query)', () => {
    render(<PartnerOrders onViewOrder={vi.fn()} />);
    expect(screen.getByText('Orders table mock partner-1')).toBeInTheDocument();
  });
});
