"use client";

import { ArrowUpDown, Flag } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PRIORITY_FILTER_OPTIONS,
  SORT_OPTIONS,
  STATUS_FILTER_OPTIONS,
} from "@/constants/task.constants";
import { cn } from "@/lib/utils";
import type { TaskFilters } from "@/types/task.types";

interface TaskFiltersProps {
  filters: TaskFilters;
  onChange: (patch: Partial<TaskFilters>) => void;
  showStatus?: boolean;
}

export function TaskFilters({
  filters,
  onChange,
  showStatus = true,
}: TaskFiltersProps) {
  return (
    <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:gap-2">
      {showStatus ? (
        <div
          role="group"
          aria-label="Filter by status"
          className="inline-flex w-full items-center gap-1 rounded-xl bg-slate-100/90 p-1 sm:w-fit"
        >
          {STATUS_FILTER_OPTIONS.map((option) => {
            const isActive = filters.status === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChange({ status: option.value })}
                aria-pressed={isActive}
                className={cn(
                  "flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex-none",
                  isActive
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-800",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
        <Select
          items={PRIORITY_FILTER_OPTIONS}
          value={filters.priority}
          onValueChange={(value) =>
            onChange({ priority: value as TaskFilters["priority"] })
          }
        >
          <SelectTrigger
            aria-label="Filter by priority"
            className="h-9 w-full rounded-xl border-blue-100 bg-white text-xs shadow-xs sm:w-[152px]"
          >
            <Flag className="size-3.5 text-slate-400" aria-hidden="true" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            {PRIORITY_FILTER_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          items={SORT_OPTIONS}
          value={filters.sort}
          onValueChange={(value) =>
            onChange({ sort: value as TaskFilters["sort"] })
          }
        >
          <SelectTrigger
            aria-label="Sort tasks"
            className="h-9 w-full rounded-xl border-blue-100 bg-white text-xs shadow-xs sm:w-[160px]"
          >
            <ArrowUpDown
              className="size-3.5 text-slate-400"
              aria-hidden="true"
            />
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
