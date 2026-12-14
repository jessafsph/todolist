"use client";

import { useCallback, useEffect, useState } from "react";

import { getErrorMessage } from "@/lib/errors";
import { taskService } from "@/services/task.service";
import type {
  CreateTaskInput,
  Task,
  UpdateTaskInput,
} from "@/types/task.types";

export interface UseTasksResult {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  isTaskPending: (id: string) => boolean;
  refresh: () => Promise<void>;
  createTask: (input: CreateTaskInput) => Promise<Task>;
  updateTask: (id: string, input: UpdateTaskInput) => Promise<Task>;
  toggleTask: (task: Task) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
}

/**
 * Owns task state and the asynchronous lifecycle around the task service.
 * Components stay free of API calls and optimistic/pending bookkeeping.
 */
export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pendingTaskIds, setPendingTaskIds] = useState<ReadonlySet<string>>(
    new Set<string>(),
  );

  useEffect(() => {
    let isCancelled = false;

    taskService
      .getTasks()
      .then((nextTasks) => {
        if (isCancelled) {
          return;
        }

        setTasks(nextTasks);
        setError(null);
      })
      .catch((loadError: unknown) => {
        if (!isCancelled) {
          setError(getErrorMessage(loadError));
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const refresh = useCallback(async () => {
    setIsLoading(true);

    try {
      const nextTasks = await taskService.getTasks();
      setTasks(nextTasks);
      setError(null);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const markPending = useCallback((id: string, isPending: boolean) => {
    setPendingTaskIds((previous) => {
      const next = new Set(previous);

      if (isPending) {
        next.add(id);
      } else {
        next.delete(id);
      }

      return next;
    });
  }, []);

  const createTask = async (input: CreateTaskInput): Promise<Task> => {
    const task = await taskService.createTask(input);
    setTasks((previous) => [task, ...previous]);

    return task;
  };

  const updateTask = async (
    id: string,
    input: UpdateTaskInput,
  ): Promise<Task> => {
    const updatedTask = await taskService.updateTask(id, input);
    setTasks((previous) =>
      previous.map((task) => (task.id === id ? updatedTask : task)),
    );

    return updatedTask;
  };

  const toggleTask = async (task: Task): Promise<Task> => {
    markPending(task.id, true);

    try {
      const updatedTask = await taskService.setTaskCompleted(
        task.id,
        !task.completed,
      );
      setTasks((previous) =>
        previous.map((item) => (item.id === task.id ? updatedTask : item)),
      );

      return updatedTask;
    } finally {
      markPending(task.id, false);
    }
  };

  const deleteTask = async (id: string): Promise<void> => {
    await taskService.deleteTask(id);
    setTasks((previous) => previous.filter((task) => task.id !== id));
  };

  const isTaskPending = (id: string) => pendingTaskIds.has(id);

  return {
    tasks,
    isLoading,
    error,
    isTaskPending,
    refresh,
    createTask,
    updateTask,
    toggleTask,
    deleteTask,
  };
}
