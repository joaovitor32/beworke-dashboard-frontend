'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@heroui/react';

import { TextField } from '@/components/composites';

import { AuthFormShell } from './auth-form-shell';

const inviteSchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, 'Informe o código do convite')
    .max(32, 'Código inválido'),
});

type InviteFormValues = z.infer<typeof inviteSchema>;

export type InviteFormProps = {
  onContinue: (code: string) => void;
};

/**
 * A API não expõe GET /invitations/validate.
 * Validamos o formato aqui e preservamos o código no cadastro;
 * a validação definitiva ocorre em POST /users.
 */
export function InviteForm({ onContinue }: InviteFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<InviteFormValues>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { code: '' },
  });

  const onSubmit = handleSubmit((values) => {
    onContinue(values.code.trim());
  });

  return (
    <AuthFormShell
      footer={
        <p className="text-default-500">
          Já tem conta?{' '}
          <a
            className="text-foreground font-medium underline-offset-2 hover:underline"
            href="/auth/sign-in"
          >
            Entrar
          </a>
        </p>
      }
      subtitle="A API valida o convite no momento do cadastro"
      title="Código de convite"
    >
      <form className="flex flex-col gap-4" noValidate onSubmit={onSubmit}>
        <Controller
          control={control}
          name="code"
          render={({ field }) => (
            <TextField
              {...field}
              errorMessage={errors.code?.message}
              label="Código"
              placeholder="Cole o código recebido"
            />
          )}
        />
        <Button className="w-full" type="submit">
          Continuar para cadastro
        </Button>
      </form>
    </AuthFormShell>
  );
}
