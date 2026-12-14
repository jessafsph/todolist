import type { Metadata } from "next";

import { TasksView } from "@/features/tasks/components/tasks-view";

export const metadata: Metadata = {
  title: "Today",
  description: "Focus on the tasks that are due today.",
};

export default function TodayPage() {
  return <TasksView view="today" />;
}
