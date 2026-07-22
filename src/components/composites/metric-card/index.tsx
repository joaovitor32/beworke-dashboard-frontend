'use client';

import type { ReactNode } from 'react';

import { Card } from '@heroui/react';

type MetricCardProps = {
  title: string;
  value: string;
  description?: string;
  icon?: ReactNode;
  className?: string;
};

export function MetricCard({ title, value, description, icon, className = '' }: MetricCardProps) {
  return (
    <Card className={`p-4 ${className}`.trim()}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-default-500 text-sm font-medium">{title}</span>
          <span className="text-foreground text-2xl font-semibold tracking-tight">{value}</span>
          {description ? <span className="text-default-400 text-xs">{description}</span> : null}
        </div>
        {icon ? <div className="text-default-400">{icon}</div> : null}
      </div>
    </Card>
  );
}
