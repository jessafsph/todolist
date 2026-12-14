import type { Metadata } from "next";

import { TasksView } from "@/features/tasks/components/tasks-view";

export const metadata: Metadata = {
  title: "Completed",
  description: "Review everything you have already accomplished.",
};

export default function CompletedPage() {
  return <TasksView view="completed" />;
}
