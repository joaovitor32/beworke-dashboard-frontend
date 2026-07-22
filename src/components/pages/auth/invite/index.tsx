'use client';

import { useRouter } from 'next/navigation';

import { InviteForm } from '@/widgets/auth';

export function InvitePage() {
  const router = useRouter();

  return (
    <InviteForm
      onContinue={(code) => {
        router.push(`/auth/sign-up?invite=${encodeURIComponent(code)}`);
      }}
    />
  );
}
