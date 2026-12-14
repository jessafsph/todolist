import type { ReactNode } from "react";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { TasksProvider } from "@/features/tasks/context/tasks-provider";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <TasksProvider>
      <DashboardShell>{children}</DashboardShell>
    </TasksProvider>
  );
}
