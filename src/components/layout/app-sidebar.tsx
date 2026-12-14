import { SidebarContent } from "./sidebar-content";

export function AppSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-blue-100/80 bg-sidebar/95 backdrop-blur lg:block">
      <SidebarContent />
    </aside>
  );
}
