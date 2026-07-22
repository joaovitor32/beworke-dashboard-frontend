'use client';

import { useRouter, useSearchParams } from 'next/navigation';

import { SignUpForm } from '@/widgets/auth';

export function SignUpPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inviteFromQuery = searchParams.get('invite') ?? '';

  return (
    <SignUpForm
      inviteCode={inviteFromQuery}
      onSuccess={() => {
        router.replace('/auth/sign-in');
      }}
    />
  );
}
