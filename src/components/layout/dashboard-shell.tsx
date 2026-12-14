"use client";

import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";

import { AppSidebar } from "./app-sidebar";
import { MobileNav } from "./mobile-nav";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-surface min-h-screen">
      <AppSidebar />

      <div className="flex min-h-screen flex-col lg:pl-72">
        <MobileNav />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          {children}
        </main>
      </div>

      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}
