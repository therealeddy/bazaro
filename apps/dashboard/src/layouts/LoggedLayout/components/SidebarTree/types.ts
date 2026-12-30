import type { LucideIcon } from 'lucide-react';

type SidebarLink = { to: string; children?: never };

type SidebarGroup = { children: SidebarItem[]; to?: never };

type SidebarItemBase = {
  id: string;
  label: string;
  icon?: LucideIcon;
};

export type SidebarGroupItem = SidebarItemBase & SidebarGroup;

export type SidebarItem = SidebarItemBase & (SidebarLink | SidebarGroup);
