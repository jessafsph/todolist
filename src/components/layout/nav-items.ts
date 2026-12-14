import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  CalendarDays,
  CircleCheckBig,
  ListTodo,
} from "lucide-react";

import type { TaskView } from "@/types/task.types";

export interface NavItem {
  view: TaskView;
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { view: "all", href: "/tasks", label: "All Tasks", icon: ListTodo },
  { view: "today", href: "/tasks/today", label: "Today", icon: CalendarDays },
  {
    view: "upcoming",
    href: "/tasks/upcoming",
    label: "Upcoming",
    icon: CalendarClock,
  },
  {
    view: "completed",
    href: "/tasks/completed",
    label: "Completed",
    icon: CircleCheckBig,
  },
];
