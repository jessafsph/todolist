"use client";

import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  CircleCheckBig,
  Inbox,
  Plus,
  SearchX,
  Sun,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DEFAULT_TASK_FILTERS,
  TASK_VIEW_META,
} from "@/constants/task.constants";
import { getErrorMessage } from "@/lib/errors";
import { cn } from "@/lib/utils";
import type {
  CreateTaskInput,
  Task,
  TaskFilters,
  TaskView,
} from "@/types/task.types";

import { useTasksContext } from "../context/tasks-provider";
import {
  filterTasksByView,
  getTaskStats,
  hasActiveTaskFilters,
  queryTasks,
} from "../utils/task.utils";
import { TaskDeleteDialog } from "./task-delete-dialog";
import { TaskFilters as TaskFiltersBar } from "./task-filters";
import { TaskFormDialog } from "./task-form-dialog";
import { TaskList } from "./task-list";
import { TaskSearch } from "./task-search";
import { TaskStats } from "./task-stats";

const VIEW_EMPTY_ICONS: Record<TaskView, LucideIcon> = {
  all: Inbox,
  today: Sun,
  upcoming: CalendarClock,
  completed: CircleCheckBig,
};

export function TasksView({ view }: { view: TaskView }) {
  const meta = TASK_VIEW_META[view];
  const {
    tasks,
    isLoading,
    error,
    refresh,
    createTask,
    updateTask,
    toggleTask,
    deleteTask,
    isTaskPending,
  } = useTasksContext();

  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_TASK_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);
  const viewTasks = useMemo(
    () => filterTasksByView(tasks, view),
    [tasks, view],
  );
  const visibleTasks = useMemo(
    () => queryTasks(viewTasks, filters),
    [viewTasks, filters],
  );

  const hasFilters = hasActiveTaskFilters(filters);
  const showStatusFilter = view === "all" || view === "today";

  const updateFilters = (patch: Partial<TaskFilters>) => {
    setFilters((previous) => ({ ...previous, ...patch }));
  };

  const clearFilters = () => {
    setFilters({ ...DEFAULT_TASK_FILTERS });
  };

  const openCreateDialog = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const openEditDialog = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleFormOpenChange = (open: boolean) => {
    setIsFormOpen(open);

    if (!open) {
      setEditingTask(null);
    }
  };

  const handleSubmit = async (values: CreateTaskInput) => {
    if (editingTask) {
      await updateTask(editingTask.id, values);
      setIsFormOpen(false);
      setEditingTask(null);
      toast.success("Task updated");

      return;
    }

    await createTask(values);
    setIsFormOpen(false);
    toast.success("Task created");
  };

  const handleToggle = async (task: Task) => {
    try {
      await toggleTask(task);
      toast.success(task.completed ? "Task reopened" : "Task completed");
    } catch (toggleError) {
      toast.error(getErrorMessage(toggleError));
    }
  };

  const handleDeleteOpenChange = (open: boolean) => {
    if (!open && !isDeleting) {
      setDeletingTask(null);
    }
  };

  const confirmDelete = async () => {
    if (!deletingTask) {
      return;
    }

    setIsDeleting(true);

    try {
      await deleteTask(deletingTask.id);
      setDeletingTask(null);
      toast.success("Task deleted");
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError));
    } finally {
      setIsDeleting(false);
    }
  };

  const addTaskButton = (
    <Button
      type="button"
      onClick={openCreateDialog}
      className="h-10 w-full rounded-xl bg-blue-600 px-4 text-white shadow-sm shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-md sm:w-auto"
    >
      <Plus className="size-4" aria-hidden="true" />
      Add task
    </Button>
  );

  const EmptyIcon = VIEW_EMPTY_ICONS[view];

  const renderEmptyState = () => {
    if (visibleTasks.length > 0) {
      return null;
    }

    if (viewTasks.length > 0) {
      return (
        <EmptyState
          icon={SearchX}
          title="No tasks match your filters"
          description="Try a different search term, or clear the filters to see everything in this view."
          action={
            <Button type="button" variant="outline" onClick={clearFilters}>
              <X className="size-4" aria-hidden="true" />
              Clear filters
            </Button>
          }
        />
      );
    }

    if (stats.total === 0) {
      return (
        <EmptyState
          icon={Inbox}
          title="No tasks yet"
          description="Create your first task and start turning plans into progress."
          action={addTaskButton}
        />
      );
    }

    return (
      <EmptyState
        icon={EmptyIcon}
        title={meta.emptyTitle}
        description={meta.emptyDescription}
        action={
          view === "completed" ? (
            <Link
              href="/tasks"
              className={cn(buttonVariants({ variant: "outline" }), "rounded-xl")}
            >
              View all tasks
            </Link>
          ) : (
            addTaskButton
          )
        }
      />
    );
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <PageHeader
        title={meta.title}
        description={meta.description}
        actions={addTaskButton}
      />

      <TaskStats stats={stats} isLoading={isLoading} />

      <section
        aria-label="Search and filter tasks"
        className="space-y-3 rounded-2xl border border-blue-100/80 bg-white/90 p-4 shadow-xs backdrop-blur"
      >
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <TaskSearch
            value={filters.search}
            onChange={(search) => updateFilters({ search })}
            className="xl:max-w-sm xl:flex-1"
          />

          <div className="xl:ml-auto">
            <TaskFiltersBar
              filters={filters}
              onChange={updateFilters}
              showStatus={showStatusFilter}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <p
            className="text-xs font-medium text-slate-500"
            role="status"
            aria-live="polite"
          >
            {isLoading
              ? "Loading tasks…"
              : `${visibleTasks.length} ${
                  visibleTasks.length === 1 ? "task" : "tasks"
                }`}
          </p>

          {hasFilters ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-7 text-xs text-slate-500 hover:text-slate-900"
            >
              <X className="size-3.5" aria-hidden="true" />
              Clear filters
            </Button>
          ) : null}
        </div>
      </section>

      <TaskList
        tasks={visibleTasks}
        isLoading={isLoading}
        error={error}
        onRetry={() => void refresh()}
        emptyState={renderEmptyState()}
        onToggle={handleToggle}
        onEdit={openEditDialog}
        onDelete={setDeletingTask}
        isTaskPending={isTaskPending}
      />

      <TaskFormDialog
        open={isFormOpen}
        onOpenChange={handleFormOpenChange}
        task={editingTask}
        onSubmit={handleSubmit}
      />

      <TaskDeleteDialog
        task={deletingTask}
        isDeleting={isDeleting}
        onOpenChange={handleDeleteOpenChange}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
