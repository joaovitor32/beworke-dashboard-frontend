'use client';

import { Chip } from '@heroui/react';

export type StatusBadgeStatus = 'ACTIVE' | 'INACTIVE' | 'BANNED';

const STATUS_COLOR: Record<StatusBadgeStatus, 'success' | 'danger' | 'warning'> = {
  ACTIVE: 'success',
  INACTIVE: 'danger',
  BANNED: 'warning',
};

const STATUS_LABEL: Record<StatusBadgeStatus, string> = {
  ACTIVE: 'Ativo',
  INACTIVE: 'Inativo',
  BANNED: 'Banido',
};

type StatusBadgeProps = {
  status: StatusBadgeStatus;
  className?: string;
};

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  return (
    <Chip className={className} color={STATUS_COLOR[status]} size="sm" variant="soft">
      {STATUS_LABEL[status]}
    </Chip>
  );
}
