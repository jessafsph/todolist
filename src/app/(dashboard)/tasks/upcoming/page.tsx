import type { Metadata } from "next";

import { TasksView } from "@/features/tasks/components/tasks-view";

export const metadata: Metadata = {
  title: "Upcoming",
  description: "Stay ahead of the tasks that are due soon.",
};

export default function UpcomingPage() {
  return <TasksView view="upcoming" />;
}
