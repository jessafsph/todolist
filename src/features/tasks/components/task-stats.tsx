import {
  CircleCheckBig,
  Clock3,
  ListTodo,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { TaskStats as TaskStatsData } from "@/types/task.types";

interface TaskStatsProps {
  stats: TaskStatsData;
  isLoading?: boolean;
}

interface StatCard {
  label: string;
  value: string | number;
  hint: string;
  icon: LucideIcon;
  iconClassName: string;
  showProgress?: boolean;
}

export function TaskStats({ stats, isLoading = false }: TaskStatsProps) {
  if (isLoading) {
    return (
      <section
        aria-label="Task statistics"
        aria-busy="true"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-border/80 bg-card p-4 shadow-xs"
          >
            <Skeleton className="size-9 rounded-xl" />
            <Skeleton className="mt-3 h-7 w-14" />
            <Skeleton className="mt-2 h-3 w-20" />
          </div>
        ))}
      </section>
    );
  }

  const cards: StatCard[] = [
    {
      label: "Total tasks",
      value: stats.total,
      hint: "Everything in your workspace",
      icon: ListTodo,
      iconClassName: "bg-blue-50 text-blue-600",
    },
    {
      label: "Pending",
      value: stats.pending,
      hint: "Still to do",
      icon: Clock3,
      iconClassName: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed",
      value: stats.completed,
      hint: "Done and dusted",
      icon: CircleCheckBig,
      iconClassName: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Completion",
      value: `${stats.completionRate}%`,
      hint: `${stats.completed} of ${stats.total} finished`,
      icon: TrendingUp,
      iconClassName: "bg-indigo-50 text-indigo-600",
      showProgress: true,
    },
  ];

  return (
    <section
      aria-label="Task statistics"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className="rounded-2xl border border-border/80 bg-card p-4 shadow-xs transition-shadow hover:shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "grid size-9 place-items-center rounded-xl",
                  card.iconClassName,
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
              </span>
            </div>

            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
              {card.value}
            </p>
            <p className="text-xs font-medium text-slate-500">{card.label}</p>

            {card.showProgress ? (
              <Progress
                value={stats.completionRate}
                aria-label="Completion percentage"
                className="mt-2.5 [&_[data-slot=progress-indicator]]:bg-indigo-500 [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-indigo-100"
              />
            ) : (
              <p className="mt-2 text-[11px] text-slate-400">{card.hint}</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
