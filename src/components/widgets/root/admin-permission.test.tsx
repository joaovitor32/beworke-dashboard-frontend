import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

import { AdminDashboard } from './admin-dashboard';

vi.mock('@/store/services', () => ({
  useGetPartnersQuery: () => ({
    data: [
      {
        id: '1',
        name: 'Ana',
        email: 'ana@test.com',
        status: 'ACTIVE',
        createdAt: '2024-01-01T00:00:00.000Z',
      },
    ],
    isLoading: false,
    isError: false,
    refetch: vi.fn(),
  }),
  useGetOrdersQuery: () => ({
    data: { data: [] },
    isLoading: false,
    isError: false,
    refetch: vi.fn(),
  }),
  deriveOrdersMetrics: () => ({
    totalOrders: 0,
    totalRevenue: 0,
    averageTicket: 0,
    paidOrders: 0,
  }),
  useCreateInviteMutation: () => [vi.fn(), { isLoading: false }],
}));

vi.mock('@heroui/react', async () => {
  const actual = await vi.importActual('@heroui/react');
  return {
    ...actual,
    useOverlayState: () => ({
      isOpen: false,
      setOpen: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      toggle: vi.fn(),
    }),
  };
});

describe('Permissão por perfil (ROOT widgets)', () => {
  it('exibe ação administrativa de convite no dashboard ROOT', () => {
    render(
      <AdminDashboard
        getPartnerDetailHref={(id) => `/partners/${id}`}
        partnersHref="/partners"
      />,
    );
    expect(screen.getAllByRole('button', { name: /convidar partner/i }).length).toBeGreaterThan(0);
    expect(screen.getByText('Visão administrativa')).toBeInTheDocument();
  });
});
