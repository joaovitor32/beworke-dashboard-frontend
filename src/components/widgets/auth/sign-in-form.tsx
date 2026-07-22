'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@heroui/react';

import { PasswordField, TextField } from '@/components/composites';
import { useSignInMutation } from '@/store/services/auth';
import { getErrorMessage, getErrorStatus } from '@/utils';

import { AuthFormShell } from './auth-form-shell';

const signInSchema = z.object({
  email: z.email('Informe um e-mail válido'),
  password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres'),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export function SignInForm() {
  const [signIn, { isLoading, error, isError }] = useSignInMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const result = await signIn(values).unwrap();

      if (!result.token || !result.user) {
        setError('root', {
          message: 'Login requer verificação adicional. Contate o administrador.',
        });
      }
    } catch {
      // handled via isError below
    }
  });

  const status = getErrorStatus(error);
  const formError =
    errors.root?.message ??
    (isError
      ? status === 401
        ? 'Credenciais inválidas'
        : getErrorMessage(error, 'Não foi possível entrar')
      : null);

  return (
    <AuthFormShell
      footer={
        <p className="text-default-500">
          Tem um convite?{' '}
          <a
            className="text-foreground font-medium underline-offset-2 hover:underline"
            href="/invite"
          >
            Validar código
          </a>
        </p>
      }
      subtitle="Acesse a área administrativa ou do parceiro"
      title="Entrar"
    >
      <form className="flex flex-col gap-4" noValidate onSubmit={onSubmit}>
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <TextField
              {...field}
              autoComplete="email"
              errorMessage={errors.email?.message}
              label="E-mail"
              placeholder="voce@empresa.com"
              type="email"
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <PasswordField
              {...field}
              autoComplete="current-password"
              errorMessage={errors.password?.message}
              label="Senha"
              placeholder="••••••••"
            />
          )}
        />
        {formError ? (
          <p className="text-danger text-sm" role="alert">
            {formError}
          </p>
        ) : null}
        <Button className="w-full" isPending={isLoading} type="submit">
          Entrar
        </Button>
      </form>
    </AuthFormShell>
  );
}
