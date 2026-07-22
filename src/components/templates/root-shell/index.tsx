'use client';

import type { ReactNode } from 'react';
import { useEffect, useMemo } from 'react';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { Avatar, Button, Chip } from '@heroui/react';

import type { NavItem } from '@/config/nav-items';
import { ROOT_NAV_ITEMS } from '@/config/nav-items';
import { useSession } from '@/providers/session-provider';

type RootShellProps = {
  children: ReactNode;
  title?: string;
};

export function RootShell({ children, title }: RootShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, appProfile, onSignOut, isLoading } = useSession();

  useEffect(() => {
    if (isLoading) return;
    if (appProfile === 'PARTNER') {
      router.replace('/');
    }
  }, [appProfile, isLoading, router]);

  const pageTitle = useMemo(() => {
    if (title) return title;
    const match = ROOT_NAV_ITEMS.find(
      (item) =>
        item.href === pathname || (item.href !== '/' && pathname.startsWith(item.href)),
    );
    return match?.label ?? 'Dashboard';
  }, [pathname, title]);

  if (appProfile === 'PARTNER') {
    return null;
  }

  return (
    <div className="bg-background relative flex min-h-screen w-full">
      <aside className="border-divider bg-background hidden h-screen w-64 shrink-0 flex-col border-r md:flex">
        <div className="flex h-full flex-col gap-6 px-3 py-4">
          <div className="flex items-center gap-3 px-2 py-1">
            <Avatar className="size-9">
              <Avatar.Fallback>{user?.name?.slice(0, 2).toUpperCase() ?? 'RT'}</Avatar.Fallback>
            </Avatar>
            <div className="flex min-w-0 flex-col">
              <span className="text-foreground truncate text-sm font-medium">
                {user?.name ?? 'Root'}
              </span>
              <span className="text-default-500 text-xs">Administrador</span>
            </div>
          </div>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
            {ROOT_NAV_ITEMS.map((item) => (
              <ShellNavItem item={item} key={item.href} pathname={pathname} />
            ))}
          </nav>
          <Button onPress={onSignOut} size="sm" variant="secondary">
            Sair
          </Button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-divider bg-background flex h-16 w-full shrink-0 items-center justify-between border-b px-6">
          <h1 className="text-foreground truncate text-xl font-semibold">{pageTitle}</h1>
          <div className="flex items-center gap-2">
            <Chip size="sm" variant="soft">
              ROOT
            </Chip>
            <span className="text-default-500 hidden text-sm sm:inline">{user?.email}</span>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}

function ShellNavItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const Icon = item.icon;
  const isCurrent =
    item.href === '/'
      ? pathname === '/'
      : pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <Link
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
        isCurrent
          ? 'bg-primary text-primary-foreground font-semibold'
          : 'text-default-600 hover:bg-default-100 hover:text-foreground'
      }`}
      href={item.href}
    >
      <Icon className="size-5 shrink-0" />
      <span className="flex-1 truncate">{item.label}</span>
    </Link>
  );
}
