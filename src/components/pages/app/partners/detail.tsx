'use client';

import { useRouter } from 'next/navigation';

import { ProfileGate } from '@/templates/profile-gate';
import { PartnerDetails } from '@/widgets/root';

type PartnerDetailPageProps = {
  partnerId: string;
};

export function PartnerDetailPage({ partnerId }: PartnerDetailPageProps) {
  const router = useRouter();

  return (
    <ProfileGate allow={['ROOT']}>
      <div className="mx-auto max-w-5xl">
        <PartnerDetails
          getOrderDetailHref={(id) => `/order/${id}`}
          onBack={() => router.push('/partners')}
          ordersHref="/orders"
          partnerId={partnerId}
        />
      </div>
    </ProfileGate>
  );
}
