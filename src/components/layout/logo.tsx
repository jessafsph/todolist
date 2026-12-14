import Link from "next/link";
import { ListChecks } from "lucide-react";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  onNavigate?: () => void;
}

export function Logo({ className, onNavigate }: LogoProps) {
  return (
    <Link
      href="/tasks"
      onClick={onNavigate}
      aria-label="Taskflow — go to all tasks"
      className={cn(
        "group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-sm shadow-blue-600/30 transition-transform duration-200 group-hover:scale-105">
        <ListChecks className="size-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="text-[15px] font-semibold tracking-tight text-slate-900">
          Taskflow
        </span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-500">
          Focus. Finish.
        </span>
      </span>
    </Link>
  );
}
