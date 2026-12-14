"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

import { Progress } from "@/components/ui/progress";
import { useTasksContext } from "@/features/tasks/context/tasks-provider";
import {
  getTaskStats,
  getTaskViewCounts,
} from "@/features/tasks/utils/task.utils";
import { cn } from "@/lib/utils";

import { Logo } from "./logo";
import { NAV_ITEMS } from "./nav-items";

interface SidebarContentProps {
  onNavigate?: () => void;
}

export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const pathname = usePathname();
  const { tasks, isLoading } = useTasksContext();

  const counts = useMemo(() => getTaskViewCounts(tasks), [tasks]);
  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  return (
    <div className="flex h-full flex-col overflow-y-auto px-5 py-6">
      <Logo onNavigate={onNavigate} />

      <nav aria-label="Task views" className="mt-8 flex flex-col gap-1">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          Workspace
        </p>

        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          const count = counts[item.view];

          return (
            <Link
              key={item.view}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900",
              )}
            >
              <Icon
                className={cn(
                  "size-[18px] shrink-0 transition-colors",
                  isActive
                    ? "text-blue-600"
                    : "text-slate-400 group-hover:text-slate-600",
                )}
                aria-hidden="true"
              />
              <span className="flex-1">{item.label}</span>
              <span
                className={cn(
                  "min-w-6 rounded-full px-1.5 py-0.5 text-center text-[11px] font-semibold tabular-nums",
                  isActive
                    ? "bg-blue-100 text-blue-700"
                    : "bg-slate-100 text-slate-500",
                )}
              >
                {isLoading ? "–" : count}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-5 pt-8">
        <section
          aria-label="Task progress"
          className="rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50/90 to-white p-4 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700">
              Your progress
            </h2>
            <span className="text-sm font-semibold tabular-nums text-blue-700">
              {isLoading ? "–" : `${stats.completionRate}%`}
            </span>
          </div>

          <Progress
            value={isLoading ? 0 : stats.completionRate}
            aria-label="Overall task completion"
            className="mt-3 [&_[data-slot=progress-indicator]]:bg-blue-600 [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-blue-100"
          />

          <p className="mt-3 text-xs leading-5 text-slate-500">
            {isLoading
              ? "Loading your progress…"
              : `${stats.completed} of ${stats.total} tasks completed`}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/80 bg-white/80 px-2.5 py-2">
              <p className="text-sm font-semibold tabular-nums text-slate-900">
                {isLoading ? "–" : stats.pending}
              </p>
              <p className="text-[11px] text-slate-500">Pending</p>
            </div>
            <div className="rounded-lg border border-white/80 bg-white/80 px-2.5 py-2">
              <p className="text-sm font-semibold tabular-nums text-slate-900">
                {isLoading ? "–" : stats.completed}
              </p>
              <p className="text-[11px] text-slate-500">Completed</p>
            </div>
          </div>
        </section>

        <p className="px-1 text-xs leading-5 text-slate-400">
          Your tasks are saved locally in this browser. No account needed.
        </p>
      </div>
    </div>
  );
}
