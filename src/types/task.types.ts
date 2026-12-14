/**
 * Core domain types shared by the UI, service layer, and mock API.
 */

export type TaskPriority = "low" | "medium" | "high";

export type TaskView = "all" | "today" | "upcoming" | "completed";

export type TaskStatusFilter = "all" | "active" | "completed";

export type TaskSortOption =
  | "created-desc"
  | "created-asc"
  | "due-date"
  | "priority";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  /** Local calendar date in `YYYY-MM-DD` format, or null when no due date is set. */
  dueDate: string | null;
  completed: boolean;
  /** ISO 8601 timestamp. */
  createdAt: string;
  /** ISO 8601 timestamp. */
  updatedAt: string;
  /** ISO 8601 timestamp, or null while the task is active. */
  completedAt: string | null;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority: TaskPriority;
  dueDate?: string | null;
}

export type UpdateTaskInput = Partial<CreateTaskInput> & {
  completed?: boolean;
};

export interface TaskFilters {
  search: string;
  status: TaskStatusFilter;
  priority: TaskPriority | "all";
  sort: TaskSortOption;
}

export interface TaskStats {
  total: number;
  pending: number;
  completed: number;
  /** Integer percentage between 0 and 100. */
  completionRate: number;
}

export type TaskViewCounts = Record<TaskView, number>;

/** Shape returned by the mock API when a request fails. */
export interface ApiErrorPayload {
  message: string;
  code?: string;
  details?: unknown;
}
