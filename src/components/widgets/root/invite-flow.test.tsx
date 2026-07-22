import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { toast } from '@heroui/react';

import { InviteFlow } from './invite-flow';

const createInviteMock = vi.fn();
const unwrapMock = vi.fn();

vi.mock('@/store/services', () => ({
  useCreateInviteMutation: () => [
    (...args: unknown[]) => {
      createInviteMock(...args);
      return { unwrap: unwrapMock };
    },
    { isLoading: false },
  ],
}));

vi.mock('@heroui/react', async () => {
  const actual = await vi.importActual('@heroui/react');
  return {
    ...actual,
    toast: {
      success: vi.fn(),
      danger: vi.fn(),
    },
    useOverlayState: () => ({
      isOpen: true,
      setOpen: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      toggle: vi.fn(),
    }),
  };
});

describe('InviteFlow', () => {
  const writeText = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    vi.clearAllMocks();
    writeText.mockClear();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
  });

  it('gera e exibe o código de convite', async () => {
    unwrapMock.mockResolvedValue({
      code: 'ABC123',
      codeIntern: 'OK',
      message: 'created',
    });

    const user = userEvent.setup();
    render(<InviteFlow />);

    await user.click(screen.getByRole('button', { name: /gerar código/i }));

    await waitFor(() => {
      expect(screen.getByText('ABC123')).toBeInTheDocument();
    });
    expect(createInviteMock).toHaveBeenCalled();
  });

  it('permite copiar o código gerado', async () => {
    unwrapMock.mockResolvedValue({
      code: 'XYZ999',
      codeIntern: 'OK',
      message: 'created',
    });

    const user = userEvent.setup();
    render(<InviteFlow />);

    await user.click(screen.getByRole('button', { name: /gerar código/i }));
    await screen.findByText('XYZ999');

    expect(screen.getByRole('button', { name: /copiar/i })).toBeEnabled();
  });

  it('trata erro da mutation de convite', async () => {
    unwrapMock.mockRejectedValue({ status: 500, data: { message: 'Falha inesperada' } });

    const user = userEvent.setup();
    render(<InviteFlow />);

    await user.click(screen.getByRole('button', { name: /gerar código/i }));

    await waitFor(() => {
      expect(toast.danger).toHaveBeenCalled();
    });
  });
});
