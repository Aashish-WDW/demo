"use client";

import { Topbar } from "@/components/portal/Topbar";
import Link from "next/link";
import {
  TrendingUp, ShoppingCart, IndianRupee, CheckCircle2, ArrowUpRight, ArrowDownRight,
  Package, ClipboardCheck, Bell, ArrowRight, Star, Users, Activity, Globe, Plus,
} from "lucide-react";
import { kpis, revenueTrend, ordersByStatus, topProducts, notifications } from "@/data/seed";
import { useProducts } from "@/store/products";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${n >= 100000 ? (n / 100000).toFixed(2) + "L" : n.toLocaleString("en-IN")}`;

export default function Overview() {
  const products = useProducts();
  const activeProducts = products.filter((p) => p.status === "active").length;
  const lowStock = products.filter((p) => p.stock <= 10).length;

  const maxRev = Math.max(...revenueTrend.map((d) => d.revenue));
  const totalOrders = ordersByStatus.reduce((s, o) => s + o.value, 0);

  const kpiCards = [
    { label: "Revenue (30d)", value: inr(kpis.revenue), delta: kpis.revenueDelta, icon: IndianRupee, tint: "bg-primary-light text-primary" },
    { label: "Orders", value: kpis.orders.toString(), delta: kpis.ordersDelta, icon: ShoppingCart, tint: "bg-success-light text-success" },
    { label: "Avg Order Value", value: inr(kpis.aov), delta: kpis.aovDelta, icon: TrendingUp, tint: "bg-info-light text-info" },
    { label: "Fulfilment Rate", value: `${kpis.fulfilment}%`, delta: kpis.fulfilmentDelta, icon: CheckCircle2, tint: "bg-warning-light text-warning" },
  ];

  const quickStats = [
    { label: "Active products", value: activeProducts, icon: Package, to: "/products" },
    { label: "Low stock items", value: lowStock, icon: Activity, to: "/warehouse" },
    { label: "Pending approvals", value: 4, icon: ClipboardCheck, to: "/approvals" },
    { label: "Avg. rating", value: "4.8 ★", icon: Star, to: "/profile" },
  ];

  return (
    <>
      <Topbar title="Overview" subtitle="Your store at a glance" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 space-y-6 max-w-[1400px]">
        {/* Welcome strip */}
        <div className="rounded-2xl border border-border bg-gradient-to-br from-primary-light/60 via-card to-card p-5 sm:p-6 shadow-soft">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-primary">Welcome back</div>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-foreground">Bazar Mela Foods</h2>
              <p className="mt-1 text-[13px] text-muted-foreground">Here's how your store performed in the last 30 days.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/products?add=1" className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-gradient-primary text-primary-foreground text-[13px] font-semibold shadow-glow hover:opacity-95 transition-opacity">
                <Plus className="h-3.5 w-3.5" /> Add product
              </Link>
              <Link href="/" className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-card border border-border text-[13px] font-semibold text-foreground hover:bg-secondary transition-colors">
                <Globe className="h-3.5 w-3.5" /> View landing page
              </Link>
            </div>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {kpiCards.map((k, i) => {
            const Icon = k.icon;
            const positive = k.delta >= 0;
            return (
              <div
                key={k.label}
                className="rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-soft hover:shadow-elevated transition-shadow animate-fade-in"
                style={{ animationDelay: `${i * 60}ms`, animationFillMode: "backwards" }}
              >
                <div className="flex items-center justify-between">
                  <div className={cn("h-9 w-9 rounded-lg grid place-items-center", k.tint)}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className={cn("inline-flex items-center gap-0.5 text-[11.5px] font-bold", positive ? "text-success" : "text-destructive")}>
                    {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {Math.abs(k.delta)}%
                  </span>
                </div>
                <div className="mt-3 text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">{k.label}</div>
                <div className="mt-1 text-xl sm:text-2xl font-bold text-foreground">{k.value}</div>
              </div>
            );
          })}
        </div>

        {/* Revenue trend + Orders by status */}
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-bold text-[15px] text-foreground">Revenue trend</div>
                <div className="text-[12px] text-muted-foreground">Weekly revenue vs previous period</div>
              </div>
              <Link href="/analytics" className="text-[12px] font-semibold text-primary hover:underline inline-flex items-center gap-1">
                Full analytics <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="h-56 flex items-end gap-2">
              {revenueTrend.map((d, i) => {
                const h = (d.revenue / maxRev) * 100;
                const ph = (d.prev / maxRev) * 100;
                return (
                  <div key={d.date} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="w-full flex items-end gap-0.5 h-48">
                      <div
                        className="flex-1 rounded-t bg-gradient-primary transition-all group-hover:opacity-100 opacity-90"
                        style={{ height: `${h}%`, animation: `fade-in 0.4s ease-out ${i * 50}ms backwards` }}
                        title={`Current: ${inr(d.revenue)}`}
                      />
                      <div
                        className="flex-1 rounded-t bg-muted transition-all"
                        style={{ height: `${ph}%`, animation: `fade-in 0.4s ease-out ${i * 50 + 100}ms backwards` }}
                        title={`Previous: ${inr(d.prev)}`}
                      />
                    </div>
                    <div className="text-[10px] text-muted-foreground font-medium">{d.date}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-4 text-[11.5px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-gradient-primary" /> This period</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-muted" /> Previous</span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-bold text-[15px] text-foreground">Orders by status</div>
                <div className="text-[12px] text-muted-foreground">{totalOrders} total this month</div>
              </div>
            </div>
            <div className="space-y-3">
              {ordersByStatus.map((o) => {
                const pct = (o.value / totalOrders) * 100;
                return (
                  <div key={o.name}>
                    <div className="flex items-center justify-between text-[12.5px] mb-1">
                      <span className="font-medium text-foreground">{o.name}</span>
                      <span className="text-muted-foreground tabular-nums">{o.value} · {pct.toFixed(0)}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: o.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick stats + Top products + Activity */}
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="font-bold text-[15px] text-foreground mb-4">Quick stats</div>
            <div className="grid grid-cols-2 gap-3">
              {quickStats.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.label}
                    href={s.to}
                    className="rounded-xl border border-border p-3 hover:border-primary/40 hover:bg-secondary/40 transition-all group"
                  >
                    <Icon className="h-4 w-4 text-primary mb-2" />
                    <div className="text-lg font-bold text-foreground">{s.value}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{s.label}</div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div className="font-bold text-[15px] text-foreground">Top products</div>
              <Link href="/products" className="text-[12px] font-semibold text-primary hover:underline">See all</Link>
            </div>
            <div className="space-y-2.5">
              {topProducts.slice(0, 5).map((p, i) => (
                <div key={p.name} className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-md bg-primary-light text-primary grid place-items-center text-[11px] font-bold">{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] font-medium text-foreground truncate">{p.name}</div>
                  </div>
                  <div className="text-[12px] font-bold text-foreground tabular-nums">{inr(p.revenue)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div className="font-bold text-[15px] text-foreground">Recent activity</div>
              <Link href="/notifications" className="text-[12px] font-semibold text-primary hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              {notifications.slice(0, 5).map((n) => (
                <div key={n.id} className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-secondary grid place-items-center shrink-0">
                    <Bell className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] font-semibold text-foreground truncate">{n.title}</div>
                    <div className="text-[11.5px] text-muted-foreground truncate">{n.body}</div>
                    <div className="text-[10.5px] text-muted-foreground/70 mt-0.5">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
