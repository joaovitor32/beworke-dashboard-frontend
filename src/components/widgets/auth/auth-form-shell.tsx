'use client';

import type { ReactNode } from 'react';

type AuthFormShellProps = {
  title: string;
  subtitle?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function AuthFormShell({ title, subtitle, footer, children }: AuthFormShellProps) {
  return (
    <div className="flex flex-col">
      <div className="mb-6 flex flex-col gap-2 text-center">
        <h1 className="text-foreground text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle ? <p className="text-default-500 text-sm">{subtitle}</p> : null}
      </div>
      {children}
      {footer ? <div className="mt-6 text-center text-sm">{footer}</div> : null}
    </div>
  );
}
