import { TASK_STORAGE_KEY } from "@/constants/task.constants";
import { storedTaskListSchema } from "@/features/tasks/schemas/task.schema";
import { toDateKey } from "@/lib/date";
import { createId } from "@/lib/id";
import type { Task } from "@/types/task.types";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function hoursAgo(hours: number, now: Date): string {
  return new Date(now.getTime() - hours * 60 * 60 * 1000).toISOString();
}

function dateKeyWithOffset(days: number, now: Date): string {
  const date = new Date(now);
  date.setDate(date.getDate() + days);

  return toDateKey(date);
}

/**
 * Friendly starter content, created only on the very first visit. Every seed
 * uses dates relative to "now" so the dashboard looks alive on any day.
 */
function createSeedTasks(): Task[] {
  const now = new Date();
  const today = dateKeyWithOffset(0, now);

  return [
    {
      id: createId(),
      title: "Prepare the quarterly roadmap",
      description:
        "Outline the key initiatives, owners, and milestones for the next quarter.",
      priority: "high",
      dueDate: today,
      completed: false,
      createdAt: hoursAgo(3, now),
      updatedAt: hoursAgo(3, now),
      completedAt: null,
    },
    {
      id: createId(),
      title: "Review the mobile design handoff",
      description:
        "Check spacing, typography, and interaction states before engineering starts.",
      priority: "medium",
      dueDate: dateKeyWithOffset(1, now),
      completed: false,
      createdAt: hoursAgo(6, now),
      updatedAt: hoursAgo(6, now),
      completedAt: null,
    },
    {
      id: createId(),
      title: "Book a dentist appointment",
      description: "Find a slot for the first week of next month.",
      priority: "low",
      dueDate: dateKeyWithOffset(4, now),
      completed: false,
      createdAt: hoursAgo(20, now),
      updatedAt: hoursAgo(20, now),
      completedAt: null,
    },
    {
      id: createId(),
      title: "Send the meeting recap to the team",
      description: "Summarize decisions and share the action items.",
      priority: "medium",
      dueDate: today,
      completed: true,
      createdAt: hoursAgo(28, now),
      updatedAt: hoursAgo(2, now),
      completedAt: hoursAgo(2, now),
    },
    {
      id: createId(),
      title: "Read the article on progressive disclosure",
      description: "",
      priority: "low",
      dueDate: null,
      completed: false,
      createdAt: hoursAgo(48, now),
      updatedAt: hoursAgo(48, now),
      completedAt: null,
    },
  ];
}

/**
 * Persistence boundary for tasks. UI components never touch localStorage
 * directly; they go through the service → api client → mock server → storage.
 */
export const taskStorage = {
  getTasks(): Task[] {
    if (!isBrowser()) {
      return [];
    }

    let raw: string | null = null;

    try {
      raw = window.localStorage.getItem(TASK_STORAGE_KEY);
    } catch {
      return [];
    }

    if (raw === null) {
      const seededTasks = createSeedTasks();
      this.saveTasks(seededTasks);

      return seededTasks;
    }

    try {
      const parsed: unknown = JSON.parse(raw);
      const result = storedTaskListSchema.safeParse(parsed);

      return result.success ? result.data : [];
    } catch {
      return [];
    }
  },

  saveTasks(tasks: Task[]): void {
    if (!isBrowser()) {
      return;
    }

    window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
  },

  clear(): void {
    if (!isBrowser()) {
      return;
    }

    window.localStorage.removeItem(TASK_STORAGE_KEY);
  },
};
