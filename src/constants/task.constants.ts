import type {
  TaskFilters,
  TaskPriority,
  TaskSortOption,
  TaskStatusFilter,
  TaskView,
} from "@/types/task.types";

export const TASK_TITLE_MAX_LENGTH = 120;
export const TASK_DESCRIPTION_MAX_LENGTH = 500;

export const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

export const PRIORITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
] as const satisfies readonly { value: TaskPriority; label: string }[];

export const PRIORITY_FILTER_OPTIONS = [
  { value: "all", label: "All priorities" },
  ...PRIORITY_OPTIONS,
] as const satisfies readonly {
  value: TaskPriority | "all";
  label: string;
}[];

interface PriorityMeta {
  label: string;
  badgeClassName: string;
  dotClassName: string;
}

export const PRIORITY_META: Record<TaskPriority, PriorityMeta> = {
  low: {
    label: "Low",
    badgeClassName:
      "border-emerald-200 bg-emerald-50 text-emerald-700",
    dotClassName: "bg-emerald-500",
  },
  medium: {
    label: "Medium",
    badgeClassName: "border-amber-200 bg-amber-50 text-amber-700",
    dotClassName: "bg-amber-500",
  },
  high: {
    label: "High",
    badgeClassName: "border-rose-200 bg-rose-50 text-rose-700",
    dotClassName: "bg-rose-500",
  },
};

export const STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
] as const satisfies readonly {
  value: TaskStatusFilter;
  label: string;
}[];

export const SORT_OPTIONS = [
  { value: "created-desc", label: "Recently created" },
  { value: "created-asc", label: "Oldest first" },
  { value: "due-date", label: "Due date" },
  { value: "priority", label: "Priority" },
] as const satisfies readonly { value: TaskSortOption; label: string }[];

export const DEFAULT_TASK_FILTERS: TaskFilters = {
  search: "",
  status: "all",
  priority: "all",
  sort: "created-desc",
};

interface TaskViewMeta {
  title: string;
  description: string;
  emptyTitle: string;
  emptyDescription: string;
}

export const TASK_VIEW_META: Record<TaskView, TaskViewMeta> = {
  all: {
    title: "All tasks",
    description: "Everything on your plate, organised in one calm place.",
    emptyTitle: "No tasks yet",
    emptyDescription:
      "Create your first task and start turning plans into progress.",
  },
  today: {
    title: "Today",
    description: "Your focus list for the day. One task at a time.",
    emptyTitle: "You're all caught up for today",
    emptyDescription:
      "Nothing is due today. Enjoy the breathing room, or plan something new.",
  },
  upcoming: {
    title: "Upcoming",
    description: "Stay a step ahead of what's coming next.",
    emptyTitle: "Nothing on the horizon",
    emptyDescription:
      "You have no upcoming tasks. Add one with a future due date to see it here.",
  },
  completed: {
    title: "Completed",
    description: "A little proof of everything you've already finished.",
    emptyTitle: "Nothing completed yet",
    emptyDescription:
      "Check off a task and celebrate it here. Progress counts.",
  },
};

export const TASK_STORAGE_KEY = "taskflow.tasks.v1";
