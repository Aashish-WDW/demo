"use client";

import { cn } from "@/lib/utils";

function Bone({ className }: { className?: string }) {
  return <div className={cn("rounded-lg bg-secondary animate-pulse", className)} />;
}

/** Lightweight skeleton shown while a page chunk is loading. */
export function PageSkeleton() {
  return (
    <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 space-y-6 max-w-[1400px] animate-fade-in">
      {/* Topbar placeholder */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Bone className="h-6 w-40" />
          <Bone className="h-3.5 w-56" />
        </div>
        <div className="flex gap-2">
          <Bone className="h-9 w-24 rounded-lg" />
          <Bone className="h-9 w-9 rounded-lg" />
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <Bone className="h-9 w-9 rounded-lg" />
              <Bone className="h-4 w-12" />
            </div>
            <Bone className="h-3 w-20" />
            <Bone className="h-7 w-28" />
          </div>
        ))}
      </div>

      {/* Content area */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <Bone className="h-4 w-32 mb-3" />
          <Bone className="h-[200px] w-full rounded-xl" />
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
          <Bone className="h-4 w-28" />
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Bone className="h-7 w-7 rounded-md" />
              <Bone className="h-3.5 flex-1" />
              <Bone className="h-3.5 w-14" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
