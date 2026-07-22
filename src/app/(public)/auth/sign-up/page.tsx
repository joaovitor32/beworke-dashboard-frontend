import { Suspense } from 'react';

import { SignUpPage } from '@/pages/auth/sign-up';

export default function SignUpRoute() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Carregando...</div>}>
      <SignUpPage />
    </Suspense>
  );
}
