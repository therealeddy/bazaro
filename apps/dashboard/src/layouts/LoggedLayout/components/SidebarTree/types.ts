import type { LucideIcon } from 'lucide-react';

export type SidebarItem = {
  id: string;
  label: string;
  icon?: LucideIcon;
  to?: string;
  badge?: string;
  children?: SidebarItem[];
};
