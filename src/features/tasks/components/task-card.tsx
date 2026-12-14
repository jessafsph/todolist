"use client";

import { Calendar, Loader2, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { PRIORITY_META } from "@/constants/task.constants";
import { formatCreatedAt, formatDueDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import type { Task } from "@/types/task.types";

interface TaskCardProps {
  task: Task;
  isPending: boolean;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskCard({
  task,
  isPending,
  onToggle,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const priority = PRIORITY_META[task.priority];
  const dueDate = formatDueDate(task.dueDate);

  const dueDateClassName = task.dueDate
    ? task.completed
      ? "border-slate-200 bg-white text-slate-500"
      : dueDate.isOverdue
        ? "border-rose-200 bg-rose-50 text-rose-600"
        : dueDate.isToday
          ? "border-blue-200 bg-blue-50 text-blue-700"
          : "border-slate-200 bg-white text-slate-500"
    : "border-slate-200 bg-slate-50 text-slate-400";

  return (
    <article
      aria-busy={isPending}
      className={cn(
        "group relative rounded-2xl border bg-card p-4 shadow-xs transition-all duration-200 hover:border-blue-200 hover:shadow-md",
        task.completed
          ? "border-slate-200 bg-slate-50/60"
          : "border-border/80 hover:-translate-y-0.5",
      )}
    >
      <div className="flex gap-3">
        <div className="pt-1">
          <Checkbox
            checked={task.completed}
            onCheckedChange={() => onToggle(task)}
            disabled={isPending}
            aria-label={
              task.completed
                ? `Mark "${task.title}" as active`
                : `Mark "${task.title}" as complete`
            }
            className="size-[18px] rounded-md"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                "break-words text-sm font-semibold leading-6 text-slate-900",
                task.completed &&
                  "text-slate-400 line-through decoration-slate-300",
              )}
            >
              {task.title}
            </h3>

            <div className="-mr-1 -mt-1 flex shrink-0 items-center gap-0.5 opacity-80 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => onEdit(task)}
                aria-label={`Edit task: ${task.title}`}
                className="text-slate-400 hover:bg-blue-50 hover:text-blue-700"
              >
                <Pencil className="size-3.5" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => onDelete(task)}
                aria-label={`Delete task: ${task.title}`}
                className="text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {task.description ? (
            <p
              className={cn(
                "mt-1 line-clamp-2 break-words text-sm leading-6 text-slate-500",
                task.completed && "text-slate-400",
              )}
            >
              {task.description}
            </p>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium",
                priority.badgeClassName,
              )}
            >
              <span
                className={cn("size-1.5 rounded-full", priority.dotClassName)}
                aria-hidden="true"
              />
              {priority.label} priority
            </span>

            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
                dueDateClassName,
              )}
            >
              <Calendar className="size-3" aria-hidden="true" />
              {dueDate.label}
            </span>

            <span className="text-[11px] text-slate-400">
              Created {formatCreatedAt(task.createdAt)}
            </span>

            {isPending ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600">
                <Loader2
                  className="size-3 animate-spin"
                  aria-hidden="true"
                />
                Saving…
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
