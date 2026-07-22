'use client';

import { ChevronDown, ChevronUp } from '@gravity-ui/icons';

import type { ComponentType } from 'react';

import { Card, cn } from '@heroui/react';

export type KpiCardVariant = 'primary' | 'success' | 'warning' | 'danger' | 'default';

export type KpiCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ComponentType<{ className?: string }>;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  isActive?: boolean;
  onClick?: () => void;
  variant?: KpiCardVariant;
  className?: string;
};

export function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  isActive = false,
  onClick,
  variant = 'default',
  className,
}: KpiCardProps) {
  const isClickable = !!onClick;

  // Variant classes for active state borders and active background colors
  const variantStyles: Record<
    KpiCardVariant,
    {
      activeBorder: string;
      activeBg: string;
      iconBg: string;
    }
  > = {
    primary: {
      activeBorder: 'border-primary ring-1 ring-primary/30',
      activeBg: 'bg-primary/5',
      iconBg: 'bg-primary/20 text-primary',
    },
    success: {
      activeBorder: 'border-success ring-1 ring-success/30',
      activeBg: 'bg-success/5',
      iconBg: 'bg-success/20 text-success',
    },
    warning: {
      activeBorder: 'border-warning ring-1 ring-warning/30',
      activeBg: 'bg-warning/5',
      iconBg: 'bg-warning/20 text-warning',
    },
    danger: {
      activeBorder: 'border-danger ring-1 ring-danger/30',
      activeBg: 'bg-danger/5',
      iconBg: 'bg-danger/20 text-danger',
    },
    default: {
      activeBorder: 'border-default-400 ring-1 ring-default-400/30',
      activeBg: 'bg-default-100/50 dark:bg-default-100/20',
      iconBg: 'bg-default-200 text-default-600 dark:bg-default-100 dark:text-default-400',
    },
  };

  const style = variantStyles[variant];

  return (
    <Card
      {...(isClickable ? { onClick } : {})}
      className={
        cn(
          'relative flex flex-col gap-2 overflow-hidden rounded-xl border p-4 transition-all duration-200 select-none',
          isClickable && 'cursor-pointer hover:scale-[1.01]',
          isActive
            ? cn(style.activeBorder, style.activeBg, 'shadow-sm')
            : 'border-divider bg-content1/40 hover:border-default-400 hover:bg-content1/70',
          className,
        ) || ''
      }
    >
      <div className="flex items-center justify-between">
        <span className="text-default-500 text-xs font-semibold tracking-wider uppercase">
          {title}
        </span>
        {Icon && (
          <div
            className={cn(
              'rounded-lg p-1.5 transition-colors',
              isActive ? style.iconBg : 'bg-default-100 text-default-500 dark:bg-default-800',
            )}
          >
            <Icon className="size-5" />
          </div>
        )}
      </div>

      <div className="mt-1 flex items-baseline justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-foreground text-2xl font-bold tabular-nums">{value}</span>
          {subtitle && <span className="text-default-500 text-xs font-medium">{subtitle}</span>}
        </div>

        {trend && trendValue && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-xs font-semibold',
              trend === 'up'
                ? 'text-success'
                : trend === 'down'
                  ? 'text-danger'
                  : 'text-default-500',
            )}
          >
            {trend === 'up' && <ChevronUp className="size-3" />}
            {trend === 'down' && <ChevronDown className="size-3" />}
            {trendValue}
          </span>
        )}
      </div>
    </Card>
  );
}
