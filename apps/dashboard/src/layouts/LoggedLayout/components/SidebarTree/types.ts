import type { LucideIcon } from 'lucide-react';

type SidebarLink = { to: string; children?: never };

type SidebarGroup = { children: SidebarItem[]; to?: never };

export type SidebarItem = {
  id: string;
  label: string;
  icon?: LucideIcon;
} & (SidebarLink | SidebarGroup);
