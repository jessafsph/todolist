"use client";

import type { ReactNode } from "react";

import { ErrorState } from "@/components/shared/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { Task } from "@/types/task.types";

import { TaskCard } from "./task-card";

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  emptyState: ReactNode;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  isTaskPending: (id: string) => boolean;
}

function TaskCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-xs">
      <div className="flex gap-3">
        <Skeleton className="mt-0.5 size-[18px] rounded-md" />
        <div className="min-w-0 flex-1">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="mt-2 h-3 w-full max-w-md" />
          <Skeleton className="mt-2 h-3 w-3/4 max-w-sm" />
          <div className="mt-3 flex gap-2">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-5 w-24 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TaskList({
  tasks,
  isLoading,
  error,
  onRetry,
  emptyState,
  onToggle,
  onEdit,
  onDelete,
  isTaskPending,
}: TaskListProps) {
  if (isLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        aria-label="Loading tasks"
        className="space-y-3"
      >
        <TaskCardSkeleton />
        <TaskCardSkeleton />
        <TaskCardSkeleton />
        <span className="sr-only">Loading tasks…</span>
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (tasks.length === 0) {
    return <>{emptyState}</>;
  }

  return (
    <section aria-label="Task list" className="space-y-3">
      <h2 className="sr-only">Tasks</h2>
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li key={task.id}>
            <TaskCard
              task={task}
              isPending={isTaskPending(task.id)}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
