import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "We couldn't load your tasks",
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-4 rounded-2xl border border-rose-200 bg-rose-50/70 p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-600">
          <AlertTriangle className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-rose-900">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-rose-700">{message}</p>
        </div>
      </div>

      {onRetry ? (
        <Button
          type="button"
          variant="outline"
          onClick={onRetry}
          className="shrink-0 border-rose-200 bg-white text-rose-700 hover:bg-rose-100 hover:text-rose-800"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </Button>
      ) : null}
    </div>
  );
}
