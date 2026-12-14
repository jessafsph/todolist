import type { ApiErrorPayload } from "@/types/task.types";

import { API_CONFIG } from "./api-config";
import { handleMockRequest } from "./mock-server";

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly details?: unknown;

  constructor(
    message: string,
    status: number,
    code?: string,
    details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

type QueryValue = string | number | boolean | null | undefined;

interface RequestOptions {
  headers?: HeadersInit;
  query?: Record<string, QueryValue>;
}

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const baseUrl = API_CONFIG.baseUrl.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const searchParams = new URLSearchParams();

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) {
        searchParams.set(key, String(value));
      }
    }
  }

  const search = searchParams.toString();

  return `${baseUrl}${normalizedPath}${search ? `?${search}` : ""}`;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError(
        "The request timed out. Please try again.",
        408,
        "TIMEOUT",
      );
    }

    throw new ApiError(
      "We couldn't reach the server. Check your connection and try again.",
      0,
      "NETWORK_ERROR",
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

async function request<TResponse>(
  path: string,
  method: string,
  body: unknown,
  options: RequestOptions = {},
): Promise<TResponse> {
  const url = buildUrl(path, options.query);
  const init: RequestInit = {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  if (body !== undefined) {
    init.body = JSON.stringify(body);
  }

  const response = API_CONFIG.useMockApi
    ? await handleMockRequest(url, init)
    : await fetchWithTimeout(url, init);

  if (!response.ok) {
    let payload: ApiErrorPayload | null = null;

    try {
      payload = (await response.json()) as ApiErrorPayload;
    } catch {
      payload = null;
    }

    throw new ApiError(
      payload?.message ?? "Something went wrong. Please try again.",
      response.status,
      payload?.code,
      payload?.details,
    );
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  return (await response.json()) as TResponse;
}

/**
 * Small typed wrapper around the request lifecycle. All HTTP verbs share the
 * same error handling, JSON serialization, and response parsing.
 */
export const apiClient = {
  get: <TResponse>(path: string, options?: RequestOptions) =>
    request<TResponse>(path, "GET", undefined, options),

  post: <TResponse, TBody = unknown>(
    path: string,
    body: TBody,
    options?: RequestOptions,
  ) => request<TResponse>(path, "POST", body, options),

  put: <TResponse, TBody = unknown>(
    path: string,
    body: TBody,
    options?: RequestOptions,
  ) => request<TResponse>(path, "PUT", body, options),

  patch: <TResponse, TBody = unknown>(
    path: string,
    body: TBody,
    options?: RequestOptions,
  ) => request<TResponse>(path, "PATCH", body, options),

  delete: <TResponse>(path: string, options?: RequestOptions) =>
    request<TResponse>(path, "DELETE", undefined, options),
} as const;
