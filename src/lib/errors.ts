import { ApiError } from "@/lib/api/api-client";

const FALLBACK_MESSAGE = "Something went wrong. Please try again.";

/** Converts unknown thrown values into a safe, user-facing message. */
export function getErrorMessage(
  error: unknown,
  fallback = FALLBACK_MESSAGE,
): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback;
}
