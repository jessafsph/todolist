import { PRIORITY_WEIGHT } from "@/constants/task.constants";
import { getTodayKey } from "@/lib/date";
import type {
  Task,
  TaskFilters,
  TaskSortOption,
  TaskStats,
  TaskView,
  TaskViewCounts,
} from "@/types/task.types";

/**
 * Narrows the task collection to the date-based view selected in the sidebar.
 * The `all` view intentionally keeps completed tasks visible so they can be
 * filtered or reopened from one place.
 */
export function filterTasksByView(
  tasks: Task[],
  view: TaskView,
  today?: string,
): Task[] {
  if (tasks.length === 0) {
    return [];
  }

  const todayKey = today ?? getTodayKey();

  switch (view) {
    case "today":
      return tasks.filter((task) => task.dueDate === todayKey);
    case "upcoming":
      return tasks.filter(
        (task) =>
          !task.completed &&
          task.dueDate !== null &&
          task.dueDate > todayKey,
      );
    case "completed":
      return tasks.filter((task) => task.completed);
    default:
      return tasks;
  }
}

function matchesStatus(task: Task, status: TaskFilters["status"]): boolean {
  if (status === "active") {
    return !task.completed;
  }

  if (status === "completed") {
    return task.completed;
  }

  return true;
}

function compareDueDates(a: Task, b: Task): number {
  if (a.dueDate === null && b.dueDate === null) {
    return 0;
  }

  if (a.dueDate === null) {
    return 1;
  }

  if (b.dueDate === null) {
    return -1;
  }

  return a.dueDate.localeCompare(b.dueDate);
}

function compareByCreatedDesc(a: Task, b: Task): number {
  return b.createdAt.localeCompare(a.createdAt);
}

const sortComparators: Record<TaskSortOption, (a: Task, b: Task) => number> = {
  "created-desc": compareByCreatedDesc,
  "created-asc": (a, b) => a.createdAt.localeCompare(b.createdAt),
  "due-date": (a, b) => compareDueDates(a, b) || compareByCreatedDesc(a, b),
  priority: (a, b) =>
    PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority] ||
    compareDueDates(a, b) ||
    compareByCreatedDesc(a, b),
};

function matchesSearch(task: Task, search: string): boolean {
  if (!search) {
    return true;
  }

  return (
    task.title.toLowerCase().includes(search) ||
    task.description.toLowerCase().includes(search)
  );
}

/** Applies status, priority, and search filters, then sorts a copy. */
export function queryTasks(tasks: Task[], filters: TaskFilters): Task[] {
  const search = filters.search.trim().toLowerCase();

  return tasks
    .filter(
      (task) =>
        matchesStatus(task, filters.status) &&
        (filters.priority === "all" || task.priority === filters.priority) &&
        matchesSearch(task, search),
    )
    .sort(sortComparators[filters.sort]);
}

export function hasActiveTaskFilters(filters: TaskFilters): boolean {
  return (
    filters.search.trim().length > 0 ||
    filters.status !== "all" ||
    filters.priority !== "all"
  );
}

export function getTaskStats(tasks: Task[]): TaskStats {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  return {
    total,
    pending,
    completed,
    completionRate: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export function getTaskViewCounts(
  tasks: Task[],
  today?: string,
): TaskViewCounts {
  if (tasks.length === 0) {
    return { all: 0, today: 0, upcoming: 0, completed: 0 };
  }

  const todayKey = today ?? getTodayKey();
  const pendingTasks = tasks.filter((task) => !task.completed);

  return {
    all: tasks.length,
    today: tasks.filter((task) => task.dueDate === todayKey).length,
    upcoming: pendingTasks.filter(
      (task) => task.dueDate !== null && task.dueDate > todayKey,
    ).length,
    completed: tasks.filter((task) => task.completed).length,
  };
}

