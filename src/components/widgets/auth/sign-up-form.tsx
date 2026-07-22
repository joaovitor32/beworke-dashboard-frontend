'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@heroui/react';

import { PasswordField, TextField } from '@/components/composites';
import { useAppDispatch } from '@/store/hooks';
import { useRegisterWithInviteMutation } from '@/store/services';
import { pushFeedback } from '@/store/slices/feedback.slice';
import { getErrorMessage, getErrorStatus } from '@/utils';

import { AuthFormShell } from './auth-form-shell';

const signUpSchema = z
  .object({
    name: z.string().min(3, 'Informe seu nome completo'),
    email: z.email('Informe um e-mail válido'),
    password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres'),
    confirmPassword: z.string().min(6, 'Confirme a senha'),
    inviteCode: z.string().min(1, 'Informe o código de convite'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

export type SignUpFormProps = {
  inviteCode?: string;
  onSuccess: () => void;
};

export function SignUpForm({ inviteCode = '', onSuccess }: SignUpFormProps) {
  const dispatch = useAppDispatch();
  const [register, { isLoading, error, isError }] = useRegisterWithInviteMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      inviteCode,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await register({
        name: values.name,
        email: values.email,
        password: values.password,
        verifyPassword: values.confirmPassword,
        inviteCode: values.inviteCode.trim(),
      }).unwrap();

      dispatch(
        pushFeedback({
          type: 'success',
          message: 'Cadastro realizado. Faça login para continuar.',
        }),
      );
      onSuccess();
    } catch (err) {
      const status = getErrorStatus(err);
      if (status === 400 || status === 422) {
        setError('inviteCode', {
          message: getErrorMessage(err, 'Convite inválido ou expirado'),
        });
        return;
      }
      if (status === 409) {
        setError('inviteCode', { message: 'Convite já utilizado' });
      }
    }
  });

  const formError =
    isError && !errors.inviteCode
      ? getErrorMessage(error, 'Não foi possível concluir o cadastro')
      : null;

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
      subtitle="Cadastro vinculado a um convite de Partner"
      title="Criar conta"
    >
      <form className="flex flex-col gap-4" noValidate onSubmit={onSubmit}>
        <Controller
          control={control}
          name="inviteCode"
          render={({ field }) => (
            <TextField
              {...field}
              errorMessage={errors.inviteCode?.message}
              label="Código de convite"
              placeholder="Código"
            />
          )}
        />
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <TextField
              {...field}
              autoComplete="name"
              errorMessage={errors.name?.message}
              label="Nome"
              placeholder="Seu nome"
            />
          )}
        />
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
              autoComplete="new-password"
              errorMessage={errors.password?.message}
              label="Senha"
            />
          )}
        />
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field }) => (
            <PasswordField
              {...field}
              autoComplete="new-password"
              errorMessage={errors.confirmPassword?.message}
              label="Confirmar senha"
            />
          )}
        />
        {formError ? (
          <p className="text-danger text-sm" role="alert">
            {formError}
          </p>
        ) : null}
        <Button className="w-full" isPending={isLoading} type="submit">
          Cadastrar
        </Button>
      </form>
    </AuthFormShell>
  );
}
