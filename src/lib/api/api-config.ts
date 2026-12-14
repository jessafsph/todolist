/**
 * Central API configuration.
 *
 * The app ships with a fully functional mock API that persists tasks to the
 * browser's localStorage. Set `NEXT_PUBLIC_USE_MOCK_API=false` and point
 * `NEXT_PUBLIC_API_BASE_URL` at a real backend to switch transports without
 * changing any UI code or service methods.
 */
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api",
  useMockApi: process.env.NEXT_PUBLIC_USE_MOCK_API !== "false",
  mockLatencyMs: 320,
  timeoutMs: 15_000,
} as const;

export const API_ENDPOINTS = {
  tasks: "/tasks",
  task: (id: string) => `/tasks/${encodeURIComponent(id)}`,
} as const;
