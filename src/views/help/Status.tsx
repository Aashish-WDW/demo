"use client";

import { Topbar } from "@/components/portal/Topbar";

import Link from "next/link";
import { ChevronLeft, CheckCircle2, AlertCircle, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

type SvcStatus = "operational" | "degraded" | "down";

const SERVICES: { name: string; status: SvcStatus; uptime: string }[] = [
  { name: "Vendor dashboard",   status: "operational", uptime: "99.99%" },
  { name: "Orders API",         status: "operational", uptime: "99.98%" },
  { name: "Payments & payouts", status: "operational", uptime: "99.95%" },
  { name: "Search & catalogue", status: "operational", uptime: "99.97%" },
  { name: "Storefront delivery",status: "operational", uptime: "99.99%" },
  { name: "Notifications",      status: "operational", uptime: "99.96%" },
];

const HISTORY = [
  { date: "12 Apr 2026", title: "Scheduled maintenance — Payments", impact: "10 min", status: "operational" as SvcStatus },
  { date: "28 Mar 2026", title: "Brief Search latency spike",        impact: "8 min",  status: "operational" as SvcStatus },
  { date: "14 Mar 2026", title: "All services nominal",              impact: "—",      status: "operational" as SvcStatus },
];

export default function Status() {
  return (
    <>
      <Topbar title="System status" subtitle="Live uptime for all Bazar Mela services" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 max-w-3xl">
        <Link href="/help" className="inline-flex items-center gap-1 text-[12.5px] font-medium text-muted-foreground hover:text-foreground mb-4">
          <ChevronLeft className="h-3.5 w-3.5" /> Back to Help
        </Link>

        {/* Overall status */}
        <div className="rounded-2xl border border-success/30 bg-success-light p-6 flex items-center gap-4 shadow-soft">
          <div className="h-12 w-12 rounded-xl bg-success grid place-items-center text-success-foreground">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <div className="font-bold text-[17px] text-foreground">All systems operational</div>
            <div className="text-[12.5px] text-muted-foreground">Last checked just now · auto-refreshes every 60s</div>
          </div>
        </div>

        {/* Service list */}
        <section className="mt-5 rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
          <div className="px-5 py-3 border-b border-border flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <div className="font-bold text-[14px] text-foreground">Services</div>
          </div>
          <ul className="divide-y divide-border">
            {SERVICES.map(s => (
              <li key={s.name} className="flex items-center justify-between gap-3 px-5 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <StatusDot status={s.status} />
                  <span className="text-[13.5px] font-medium text-foreground truncate">{s.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11.5px] text-muted-foreground">{s.uptime} · 90 days</span>
                  <StatusBadge status={s.status} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* History */}
        <section className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="font-bold text-[14px] text-foreground mb-3">Recent history</div>
          <ul className="space-y-3">
            {HISTORY.map(h => (
              <li key={h.title} className="flex items-start gap-3">
                <StatusDot status={h.status} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-foreground">{h.title}</div>
                  <div className="text-[11.5px] text-muted-foreground">{h.date} · impact {h.impact}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

function StatusDot({ status }: { status: SvcStatus }) {
  return (
    <span className={cn(
      "h-2.5 w-2.5 rounded-full ring-4 shrink-0",
      status === "operational" && "bg-success ring-success/15",
      status === "degraded" && "bg-warning ring-warning/15",
      status === "down" && "bg-destructive ring-destructive/15",
    )} />
  );
}

function StatusBadge({ status }: { status: SvcStatus }) {
  const map = {
    operational: { label: "Operational", cls: "bg-success-light text-success border-success/20", Icon: CheckCircle2 },
    degraded:    { label: "Degraded",    cls: "bg-warning-light text-warning border-warning/20", Icon: AlertCircle },
    down:        { label: "Down",        cls: "bg-destructive/10 text-destructive border-destructive/20", Icon: AlertCircle },
  } as const;
  const m = map[status];
  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10.5px] font-bold uppercase tracking-wide", m.cls)}>
      <m.Icon className="h-3 w-3" /> {m.label}
    </span>
  );
}
