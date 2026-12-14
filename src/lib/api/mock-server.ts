import { z } from "zod";

import {
  createTaskSchema,
  updateTaskSchema,
} from "@/features/tasks/schemas/task.schema";
import { createId } from "@/lib/id";
import { taskStorage } from "@/lib/storage/task-storage";
import type { Task } from "@/types/task.types";

import { API_CONFIG } from "./api-config";

const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function errorResponse(
  status: number,
  message: string,
  code: string,
  details?: unknown,
): Response {
  return jsonResponse({ message, code, details }, status);
}

function readJsonBody(init: RequestInit | undefined): unknown {
  const body = init?.body;

  if (typeof body !== "string" || body.length === 0) {
    return undefined;
  }

  try {
    return JSON.parse(body) as unknown;
  } catch {
    throw new Error("INVALID_JSON");
  }
}

function applyTaskUpdate(
  task: Task,
  updates: z.infer<typeof updateTaskSchema>,
): Task {
  const now = new Date().toISOString();
  const completed = updates.completed ?? task.completed;

  return {
    ...task,
    title: updates.title ?? task.title,
    description: updates.description ?? task.description,
    priority: updates.priority ?? task.priority,
    dueDate: updates.dueDate === undefined ? task.dueDate : updates.dueDate,
    completed,
    updatedAt: now,
    completedAt: completed ? (task.completedAt ?? now) : null,
  };
}

/**
 * A tiny in-browser REST implementation. It receives the same URL + RequestInit
 * pair that `fetch` would, which lets `api-client` switch between the mock and a
 * real backend without any changes in the service or UI layers.
 */
export async function handleMockRequest(
  input: string,
  init: RequestInit = {},
): Promise<Response> {
  await delay(API_CONFIG.mockLatencyMs);

  const url = new URL(input, "http://taskflow.mock");
  const pathname = url.pathname.replace(/^\/api(?=\/|$)/, "") || "/";
  const method = (init.method ?? "GET").toUpperCase();

  try {
    if (pathname === "/tasks") {
      if (method === "GET") {
        return jsonResponse(taskStorage.getTasks());
      }

      if (method === "POST") {
        const payload = createTaskSchema.parse(readJsonBody(init));
        const now = new Date().toISOString();
        const task: Task = {
          id: createId(),
          title: payload.title,
          description: payload.description ?? "",
          priority: payload.priority,
          dueDate: payload.dueDate ?? null,
          completed: false,
          createdAt: now,
          updatedAt: now,
          completedAt: null,
        };

        taskStorage.saveTasks([task, ...taskStorage.getTasks()]);

        return jsonResponse(task, 201);
      }

      return errorResponse(
        405,
        "That method is not supported for this resource.",
        "METHOD_NOT_ALLOWED",
      );
    }

    const taskRoute = /^\/tasks\/([^/]+)$/.exec(pathname);

    if (taskRoute) {
      const id = decodeURIComponent(taskRoute[1]);
      const tasks = taskStorage.getTasks();
      const existing = tasks.find((task) => task.id === id);

      if (!existing) {
        return errorResponse(404, "That task could not be found.", "NOT_FOUND");
      }

      if (method === "GET") {
        return jsonResponse(existing);
      }

      if (method === "PATCH" || method === "PUT") {
        const updates = updateTaskSchema.parse(readJsonBody(init));
        const updatedTask = applyTaskUpdate(existing, updates);

        taskStorage.saveTasks(
          tasks.map((task) => (task.id === id ? updatedTask : task)),
        );

        return jsonResponse(updatedTask);
      }

      if (method === "DELETE") {
        taskStorage.saveTasks(tasks.filter((task) => task.id !== id));

        return new Response(null, { status: 204 });
      }

      return errorResponse(
        405,
        "That method is not supported for this resource.",
        "METHOD_NOT_ALLOWED",
      );
    }

    return errorResponse(404, "The requested resource was not found.", "NOT_FOUND");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(
        422,
        error.issues[0]?.message ?? "The submitted data is invalid.",
        "VALIDATION_ERROR",
        error.issues,
      );
    }

    if (error instanceof Error && error.message === "INVALID_JSON") {
      return errorResponse(
        400,
        "The request body is not valid JSON.",
        "INVALID_JSON",
      );
    }

    return errorResponse(
      500,
      "Your tasks could not be saved. Please try again.",
      "INTERNAL_ERROR",
    );
  }
}
