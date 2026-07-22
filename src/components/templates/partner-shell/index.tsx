'use client';

import type { ReactNode } from 'react';
import { useEffect, useMemo } from 'react';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { Button, Chip } from '@heroui/react';

import { PARTNER_NAV_ITEMS } from '@/config/nav-items';
import { useSession } from '@/providers/session-provider';

type PartnerShellProps = {
  children: ReactNode;
  title?: string;
};

export function PartnerShell({ children, title }: PartnerShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, appProfile, onSignOut, isLoading } = useSession();

  useEffect(() => {
    if (isLoading) return;
    if (appProfile === 'ROOT' && pathname.startsWith('/partners')) {
      // Partner shell should not host partners routes; layout handles choice
      return;
    }
  }, [appProfile, isLoading, pathname, router]);

  const pageTitle = useMemo(() => {
    if (title) return title;
    const match = PARTNER_NAV_ITEMS.find(
      (item) =>
        item.href === pathname || (item.href !== '/' && pathname.startsWith(item.href)),
    );
    return match?.label ?? 'Dashboard';
  }, [pathname, title]);

  return (
    <div className="bg-background relative flex min-h-screen w-full flex-col">
      <header className="border-divider bg-background sticky top-0 z-20 border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="text-foreground text-sm font-semibold tracking-wide uppercase">
              Partner
            </span>
            <nav className="flex items-center gap-1">
              {PARTNER_NAV_ITEMS.map((item) => {
                const isCurrent =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                      isCurrent
                        ? 'bg-primary text-primary-foreground'
                        : 'text-default-600 hover:bg-default-100'
                    }`}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Chip size="sm" variant="soft">
              PARTNER
            </Chip>
            <span className="text-default-500 hidden text-sm md:inline">{user?.name}</span>
            <Button onPress={onSignOut} size="sm" variant="secondary">
              Sair
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
        <h1 className="text-foreground mb-4 text-xl font-semibold md:hidden">{pageTitle}</h1>
        {children}
      </main>
    </div>
  );
}
