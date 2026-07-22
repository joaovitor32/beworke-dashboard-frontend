import { Persons, House, Receipt } from '@gravity-ui/icons';

import type { ComponentType } from 'react';

export type NavItem = {
  readonly href: string;
  readonly label: string;
  readonly icon: ComponentType<{ className?: string }>;
  readonly badge?: string;
};

export const ROOT_NAV_ITEMS: readonly NavItem[] = [
  { href: '/', icon: House, label: 'Dashboard' },
  { href: '/partners', icon: Persons, label: 'Partners' },
  { href: '/orders', icon: Receipt, label: 'Orders' },
] as const;

export const PARTNER_NAV_ITEMS: readonly NavItem[] = [
  { href: '/', icon: House, label: 'Dashboard' },
  { href: '/orders', icon: Receipt, label: 'Meus Pedidos' },
] as const;

/** @deprecated use ROOT_NAV_ITEMS or PARTNER_NAV_ITEMS */
export const NAV_ITEMS = ROOT_NAV_ITEMS;

export const FOOTER_ITEMS: readonly NavItem[] = [] as const;
