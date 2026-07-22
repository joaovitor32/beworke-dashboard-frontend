'use client';

import { cn } from '@heroui/react';

type LoadingSkeletonProps = {
  className?: string;
  rows?: number;
};

export function LoadingSkeleton({ className, rows = 4 }: LoadingSkeletonProps) {
  return (
    <div aria-busy="true" aria-live="polite" className={cn('flex flex-col gap-3', className)}>
      {Array.from({ length: rows }).map((_, index) => (
        <div
          className="bg-default-200 h-12 animate-pulse rounded-lg"
          key={`skeleton-row-${index}`}
        />
      ))}
    </div>
  );
}

export function MetricSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          className="bg-default-200 h-24 animate-pulse rounded-xl"
          key={`metric-skeleton-${index}`}
        />
      ))}
    </div>
  );
}
