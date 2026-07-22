import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { PartnerDetails } from './partner-details';

const updateStatusMock = vi.fn();
const unwrapMock = vi.fn();
const dispatchMock = vi.fn();

vi.mock('@/store/hooks', () => ({
  useAppDispatch: () => dispatchMock,
  useAppSelector: vi.fn(),
}));

vi.mock('@/store/services', () => ({
  useGetPartnerByIdQuery: () => ({
    data: {
      id: 'p1',
      name: 'Partner Teste',
      email: 'partner@test.com',
      code: 'P001',
      status: 'ACTIVE',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z',
      phone: null,
      emailStatus: 'VERIFIED',
      platformRole: 'USER',
      profile: 'PARTNER',
      avatarUrl: null,
    },
    isLoading: false,
    isError: false,
    refetch: vi.fn(),
  }),
  useGetOrdersQuery: () => ({
    data: { data: [], meta: { total: 0, totalPages: 0, page: 1, pageSize: 10 } },
  }),
  useUpdatePartnerStatusMutation: () => [
    (...args: unknown[]) => {
      updateStatusMock(...args);
      return { unwrap: unwrapMock };
    },
    { isLoading: false },
  ],
  deriveOrdersMetrics: () => ({
    totalOrders: 0,
    totalRevenue: 0,
    averageTicket: 0,
    paidOrders: 0,
  }),
  filterOrdersByAffiliateUserId: () => [],
}));

vi.mock('@heroui/react', async () => {
  const actual = await vi.importActual('@heroui/react');
  return {
    ...actual,
    useOverlayState: () => ({
      isOpen: true,
      setOpen: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      toggle: vi.fn(),
    }),
  };
});

describe('PartnerDetails status update', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    unwrapMock.mockResolvedValue({ codeIntern: 'OK', message: 'updated' });
  });

  it('confirma alteração de status e despacha feedback de sucesso', async () => {
    const user = userEvent.setup();

    render(
      <PartnerDetails
        getOrderDetailHref={(id) => `/order/${id}`}
        onBack={vi.fn()}
        ordersHref="/orders"
        partnerId="p1"
      />,
    );

    expect(screen.getByText('Partner Teste')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /abrir alteração de status/i }));

    const confirm = await screen.findByRole('button', { name: /^confirmar$/i });
    await user.click(confirm);

    await waitFor(() => {
      expect(updateStatusMock).toHaveBeenCalledWith(expect.objectContaining({ id: 'p1' }));
      expect(dispatchMock).toHaveBeenCalled();
    });
  });
});
