"use client";

import { Topbar } from "@/components/portal/Topbar";
import { orders, formatINR, OrderStatus } from "@/data/seed";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Download, Eye, Printer, ArrowUpRight, ArrowDownRight, Package, Truck, CheckCircle2, Clock } from "lucide-react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const KPIS = [
  { label: "Total Orders", value: orders.length, delta: 12.4, icon: Package, tint: "bg-primary-light text-primary" },
  { label: "Pending Action", value: orders.filter(o => o.status === "received" || o.status === "confirmed").length, delta: -3.1, icon: Clock, tint: "bg-warning-light text-warning" },
  { label: "Dispatched", value: orders.filter(o => o.status === "dispatched").length, delta: 8.0, icon: Truck, tint: "bg-info-light text-info" },
  { label: "Delivered", value: orders.filter(o => o.status === "delivered").length, delta: 5.2, icon: CheckCircle2, tint: "bg-success-light text-success" },
];

const FILTERS: ("all" | OrderStatus)[] = ["all", "received", "confirmed", "packed", "dispatched", "delivered", "cancelled"];

export default function Orders() {
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");
  const filtered = useMemo(() => filter === "all" ? orders : orders.filter(o => o.status === filter), [filter]);

  return (
    <>
      <Topbar
        title="Orders"
        subtitle="Track incoming POs, fulfilment, and delivery"
        actions={
          <button className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-sm font-medium hover:bg-secondary">
            <Download className="h-4 w-4" /> Export
          </button>
        }
      />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6">
          {KPIS.map(k => {
            const Icon = k.icon;
            const positive = k.delta >= 0;
            return (
              <div key={k.label} className="stat-card">
                <div className="flex items-start justify-between">
                  <div className={cn("h-9 w-9 sm:h-10 sm:w-10 rounded-lg grid place-items-center", k.tint)}>
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <span className={cn("inline-flex items-center gap-0.5 text-[11px] sm:text-[12px] font-semibold", positive ? "text-success" : "text-destructive")}>
                    {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                    {Math.abs(k.delta)}%
                  </span>
                </div>
                <div className="mt-3 sm:mt-4">
                  <div className="text-[22px] sm:text-[28px] font-bold text-foreground tracking-tight leading-none">{k.value}</div>
                  <div className="text-[11.5px] sm:text-[12.5px] text-muted-foreground mt-1">{k.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} className={cn(
              "h-9 px-3 rounded-lg text-[12.5px] font-medium border capitalize transition-all whitespace-nowrap shrink-0",
              filter === f ? "bg-foreground text-background border-foreground" : "bg-card border-border text-foreground hover:border-primary/40"
            )}>{f === "all" ? "All orders" : f}</button>
          ))}
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-2">
          {filtered.map(o => (
            <Link key={o.id} href={`/orders/${o.id}`} className="block rounded-xl border border-border bg-card p-3.5 active:bg-primary-light/40 transition-colors">
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold text-foreground text-[13.5px]">{o.id}</div>
                <StatusBadge status={o.status} />
              </div>
              <div className="text-[13px] text-foreground mt-1 truncate">{o.buyer}</div>
              <div className="text-[11.5px] text-muted-foreground">{o.buyerType} · {o.items} items</div>
              <div className="flex items-center justify-between mt-2 text-[12px]">
                <span className="text-muted-foreground tabular-nums">{o.date} → {o.expected}</span>
                <span className="font-bold text-foreground tabular-nums">{formatINR(o.value)}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-secondary/60 text-muted-foreground text-[11px] uppercase tracking-wider">
                  <th className="text-left font-semibold px-4 py-3">Order ID</th>
                  <th className="text-left font-semibold px-4 py-3">Buyer</th>
                  <th className="text-right font-semibold px-4 py-3">Items</th>
                  <th className="text-right font-semibold px-4 py-3">Order Value</th>
                  <th className="text-left font-semibold px-4 py-3">Order Date</th>
                  <th className="text-left font-semibold px-4 py-3">Expected</th>
                  <th className="text-left font-semibold px-4 py-3">Status</th>
                  <th className="text-right font-semibold px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(o => (
                  <tr key={o.id} className="group hover:bg-primary-light/30 transition-colors">
                    <td className="px-4 py-3.5">
                      <Link href={`/orders/${o.id}`} className="font-semibold text-foreground hover:text-primary">{o.id}</Link>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-medium text-foreground">{o.buyer}</div>
                      <div className="text-[11px] text-muted-foreground">{o.buyerType}</div>
                    </td>
                    <td className="px-4 py-3.5 text-right text-foreground tabular-nums">{o.items}</td>
                    <td className="px-4 py-3.5 text-right font-semibold text-foreground tabular-nums">{formatINR(o.value)}</td>
                    <td className="px-4 py-3.5 text-muted-foreground tabular-nums">{o.date}</td>
                    <td className="px-4 py-3.5 text-muted-foreground tabular-nums">{o.expected}</td>
                    <td className="px-4 py-3.5"><StatusBadge status={o.status} /></td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                        <Link title="View" href={`/orders/${o.id}`} className="h-8 w-8 grid place-items-center rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground"><Eye className="h-4 w-4" /></Link>
                        <button title="Print" className="h-8 w-8 grid place-items-center rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground"><Printer className="h-4 w-4" /></button>
                        <button title="Invoice" className="h-8 w-8 grid place-items-center rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground"><Download className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-t border-border text-[12px] text-muted-foreground">
            <div>Showing {filtered.length} of {orders.length} orders</div>
            <div className="flex items-center gap-2">
              <span>Rows per page</span>
              <select className="h-8 px-2 rounded border border-border bg-card text-foreground"><option>25</option><option>50</option><option>100</option></select>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
