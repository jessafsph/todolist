import { apiClient } from "@/lib/api/api-client";
import { API_ENDPOINTS } from "@/lib/api/api-config";
import type {
  CreateTaskInput,
  Task,
  UpdateTaskInput,
} from "@/types/task.types";

/**
 * Task data access. Components and hooks depend on this service, never on the
 * API client or the persistence layer directly.
 */
class TaskService {
  getTasks(): Promise<Task[]> {
    return apiClient.get<Task[]>(API_ENDPOINTS.tasks);
  }

  getTask(id: string): Promise<Task> {
    return apiClient.get<Task>(API_ENDPOINTS.task(id));
  }

  createTask(input: CreateTaskInput): Promise<Task> {
    return apiClient.post<Task, CreateTaskInput>(API_ENDPOINTS.tasks, input);
  }

  updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
    return apiClient.patch<Task, UpdateTaskInput>(
      API_ENDPOINTS.task(id),
      input,
    );
  }

  setTaskCompleted(id: string, completed: boolean): Promise<Task> {
    return this.updateTask(id, { completed });
  }

  deleteTask(id: string): Promise<void> {
    return apiClient.delete<void>(API_ENDPOINTS.task(id));
  }
}

export const taskService = new TaskService();
