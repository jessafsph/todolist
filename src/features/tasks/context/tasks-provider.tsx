"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import { useTasks, type UseTasksResult } from "../hooks/use-tasks";

const TasksContext = createContext<UseTasksResult | null>(null);

/**
 * Shares a single task store between the dashboard sidebar and the active
 * task view, so statistics and counts stay in sync without duplicate fetches.
 */
export function TasksProvider({ children }: { children: ReactNode }) {
  const tasksApi = useTasks();

  return (
    <TasksContext.Provider value={tasksApi}>{children}</TasksContext.Provider>
  );
}

export function useTasksContext(): UseTasksResult {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error("useTasksContext must be used within a TasksProvider.");
  }

  return context;
}
