import type { Metadata } from "next";

import { TasksView } from "@/features/tasks/components/tasks-view";

export const metadata: Metadata = {
  title: "All tasks",
  description:
    "Browse, search, and organise every task in your Taskflow workspace.",
};

export default function TasksPage() {
  return <TasksView view="all" />;
}
