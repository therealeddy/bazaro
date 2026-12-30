import { SidebarContent } from '../SidebarContent';

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-surface lg:flex">
      <SidebarContent />
    </aside>
  );
}
