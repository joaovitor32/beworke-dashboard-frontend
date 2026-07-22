'use client';

import type { ReactNode } from 'react';

import { Button, EmptyState as HeroEmptyState } from '@heroui/react';

type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  children,
}: EmptyStateProps) {
  return (
    <HeroEmptyState className="border-divider rounded-xl border border-dashed p-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <h3 className="text-foreground text-base font-semibold">{title}</h3>
        {description ? <p className="text-default-500 max-w-md text-sm">{description}</p> : null}
        {actionLabel && onAction ? (
          <Button onPress={onAction} size="sm">
            {actionLabel}
          </Button>
        ) : null}
        {children}
      </div>
    </HeroEmptyState>
  );
}
