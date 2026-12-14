const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Converts a Date to a local-time `YYYY-MM-DD` key (no UTC shifting). */
export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getTodayKey(now = new Date()): string {
  return toDateKey(now);
}

/** Parses a `YYYY-MM-DD` key as local midnight. */
export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split("-").map(Number);

  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

export function isValidDateKey(key: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) {
    return false;
  }

  return toDateKey(parseDateKey(key)) === key;
}

/**
 * Difference in calendar days between two date keys.
 * Positive means `toKey` is in the future relative to `fromKey`.
 */
export function diffInCalendarDays(fromKey: string, toKey: string): number {
  const from = parseDateKey(fromKey).getTime();
  const to = parseDateKey(toKey).getTime();

  // Rounding keeps the result stable across daylight-saving changes.
  return Math.round((to - from) / MS_PER_DAY);
}

const mediumDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

const mediumDateWithYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const weekdayFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
});

function formatDateKey(key: string, now: Date): string {
  const date = parseDateKey(key);

  return date.getFullYear() === now.getFullYear()
    ? mediumDateFormatter.format(date)
    : mediumDateWithYearFormatter.format(date);
}

export interface DueDateInfo {
  label: string;
  isOverdue: boolean;
  isToday: boolean;
}

export function formatDueDate(
  dueDate: string | null,
  now = new Date(),
): DueDateInfo {
  if (!dueDate) {
    return { label: "No due date", isOverdue: false, isToday: false };
  }

  const today = getTodayKey(now);
  const diff = diffInCalendarDays(today, dueDate);

  if (diff === 0) {
    return { label: "Due today", isOverdue: false, isToday: true };
  }

  if (diff < 0) {
    return {
      label: `Overdue · ${formatDateKey(dueDate, now)}`,
      isOverdue: true,
      isToday: false,
    };
  }

  if (diff === 1) {
    return { label: "Tomorrow", isOverdue: false, isToday: false };
  }

  if (diff <= 6) {
    return {
      label: weekdayFormatter.format(parseDateKey(dueDate)),
      isOverdue: false,
      isToday: false,
    };
  }

  return {
    label: formatDateKey(dueDate, now),
    isOverdue: false,
    isToday: false,
  };
}

export function formatCreatedAt(isoDate: string, now = new Date()): string {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return "recently";
  }

  const diff = diffInCalendarDays(toDateKey(date), getTodayKey(now));

  if (diff === 0) {
    return "today";
  }

  if (diff === 1) {
    return "yesterday";
  }

  if (diff > 1 && diff < 7) {
    return `${diff} days ago`;
  }

  return formatDateKey(toDateKey(date), now);
}
