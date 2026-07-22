import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

import { ProfileGate } from './index';

const replaceMock = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: replaceMock, push: vi.fn() }),
}));

vi.mock('@/providers/session-provider', () => ({
  useSession: () => ({
    appProfile: 'PARTNER',
    isLoading: false,
  }),
}));

describe('ProfileGate', () => {
  it('não renderiza conteúdo ROOT para perfil PARTNER e redireciona', () => {
    render(
      <ProfileGate allow={['ROOT']}>
        <button type="button">Convidar Partner</button>
      </ProfileGate>,
    );

    expect(screen.queryByRole('button', { name: /convidar partner/i })).not.toBeInTheDocument();
    expect(replaceMock).toHaveBeenCalled();
  });
});
