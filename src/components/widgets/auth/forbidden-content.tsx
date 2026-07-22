'use client';

import { Button } from '@heroui/react';

import { AuthFormShell } from './auth-form-shell';

export type ForbiddenContentProps = {
  homeHref: string;
};

export function ForbiddenContent({ homeHref }: ForbiddenContentProps) {
  return (
    <AuthFormShell
      subtitle="Você não tem permissão para acessar este recurso."
      title="Acesso negado"
    >
      <Button className="w-full" variant="primary">
        <a href={homeHref}>Voltar ao dashboard</a>
      </Button>
    </AuthFormShell>
  );
}
