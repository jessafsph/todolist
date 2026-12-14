import { Compass } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="app-surface flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-blue-100 bg-white p-8 text-center shadow-lg shadow-blue-900/5">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
          <Compass className="size-7" aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-500">
          404
        </p>
        <h1 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
          This page wandered off
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          The page you were looking for doesn&apos;t exist. Your tasks are still
          right where you left them.
        </p>
        <Link
          href="/tasks"
          className={buttonVariants({ className: "mt-6 bg-blue-600 text-white hover:bg-blue-700" })}
        >
          Back to tasks
        </Link>
      </div>
    </main>
  );
}
