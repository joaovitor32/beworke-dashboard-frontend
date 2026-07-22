'use client';

import { ProfileGate } from '@/templates/profile-gate';
import { PartnersTable } from '@/widgets/root';

export function PartnersPage() {
  return (
    <ProfileGate allow={['ROOT']}>
      <div className="mx-auto flex max-w-7xl flex-col gap-4">
        <div>
          <h2 className="text-foreground text-lg font-semibold">Partners</h2>
          <p className="text-default-500 text-sm">Gerencie partners e convites</p>
        </div>
        <PartnersTable getPartnerDetailHref={(id) => `/partners/${id}`} />
      </div>
    </ProfileGate>
  );
}
