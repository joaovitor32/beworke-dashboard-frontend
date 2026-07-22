'use client';

import { Button } from '@heroui/react';

type PaginationControlsProps = {
  page: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
  isDisabled?: boolean;
};

export function PaginationControls({
  page,
  totalPages,
  onPrevious,
  onNext,
  isDisabled = false,
}: PaginationControlsProps) {
  const safeTotal = Math.max(totalPages, 1);

  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-default-500 text-sm">
        Página {page} de {safeTotal}
      </p>
      <div className="flex gap-2">
        <Button
          isDisabled={isDisabled || page <= 1}
          onPress={onPrevious}
          size="sm"
          variant="secondary"
        >
          Anterior
        </Button>
        <Button
          isDisabled={isDisabled || page >= safeTotal}
          onPress={onNext}
          size="sm"
          variant="secondary"
        >
          Próxima
        </Button>
      </div>
    </div>
  );
}
