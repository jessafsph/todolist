/** Generates a unique task id in the browser, with a safe fallback. */
export function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `task_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}
