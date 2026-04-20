"use client";

import { Topbar } from "@/components/portal/Topbar";
import { kpis, revenueTrend, ordersByStatus, topProducts, categoryBreakdown, formatINR } from "@/data/seed";
import { ArrowUpRight, ArrowDownRight, IndianRupee, ShoppingBag, Receipt, TrendingUp, Download, Calendar } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, BarChart, Bar, Legend, LineChart, Line } from "recharts";
import { useState } from "react";
import { cn } from "@/lib/utils";

const RANGES = ["7d", "30d", "90d", "Custom"] as const;

const KCard = ({ icon: Icon, label, value, delta, danger }: any) => {
  const positive = delta >= 0;
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between">
        <div className="h-10 w-10 rounded-lg bg-primary-light text-primary grid place-items-center">
          <Icon className="h-5 w-5" />
        </div>
        <span className={cn("inline-flex items-center gap-0.5 text-[12px] font-semibold",
          danger ? "text-destructive" : positive ? "text-success" : "text-destructive")}>
          {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
          {Math.abs(delta)}%
        </span>
      </div>
      <div className="mt-4">
        <div className={cn("text-[20px] sm:text-[26px] font-bold tracking-tight leading-none truncate", danger ? "text-destructive" : "text-foreground")}>{value}</div>
        <div className="text-[12.5px] text-muted-foreground mt-1">{label}</div>
      </div>
    </div>
  );
};

export default function Analytics() {
  const [range, setRange] = useState<typeof RANGES[number]>("30d");

  return (
    <>
      <Topbar title="Analytics" subtitle="Performance overview · compared to previous period" />
      
      <div className="border-b border-border bg-card/60 backdrop-blur-md sticky top-[64px] md:top-[68px] z-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 overflow-x-auto bm-scroll">
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:inline-flex p-1 rounded-lg bg-secondary/80">
              {RANGES.map(r => (
                <button key={r} onClick={() => setRange(r)} className={cn(
                  "px-3 h-8 rounded-md text-[12.5px] font-medium transition-all whitespace-nowrap",
                  range === r ? "bg-card text-foreground shadow-soft" : "text-muted-foreground hover:text-foreground"
                )}>{r}</button>
              ))}
            </div>
            <button className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-card border border-border text-[12.5px] font-medium hover:bg-secondary transition-colors whitespace-nowrap">
              <Calendar className="h-3.5 w-3.5 text-muted-foreground" /> Apr 1 – Apr 30
            </button>
          </div>
          
          <button className="flex-none inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-foreground text-background text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shadow-soft">
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        </div>
      </div>

      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 space-y-6 max-w-[1400px]">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KCard icon={IndianRupee} label="Total Revenue" value={formatINR(kpis.revenue)} delta={kpis.revenueDelta} />
          <KCard icon={ShoppingBag} label="Total Orders" value={kpis.orders} delta={kpis.ordersDelta} />
          <KCard icon={Receipt} label="Avg Order Value" value={formatINR(kpis.aov)} delta={kpis.aovDelta} />
          <KCard icon={TrendingUp} label="Fulfilment Rate" value={`${kpis.fulfilment}%`} delta={kpis.fulfilmentDelta} danger={kpis.fulfilment < 90} />
        </div>

        {/* Revenue Trend */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-bold text-[15px] text-foreground">Revenue Trend</div>
              <div className="text-[12px] text-muted-foreground">Daily revenue vs previous period</div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))", boxShadow: "var(--shadow-md)" }} formatter={(v: number) => formatINR(v)} />
                <Area type="monotone" dataKey="prev" stroke="hsl(var(--muted-foreground))" strokeWidth={1.5} strokeDasharray="4 4" fill="transparent" />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders by Status + Top Products */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="font-bold text-[15px] text-foreground mb-4">Orders by Status</div>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={ordersByStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                    {ordersByStatus.map((d, i) => <Cell key={i} fill={d.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 space-y-1.5">
              {ordersByStatus.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-[12px]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-muted-foreground flex-1">{s.name}</span>
                  <span className="font-semibold text-foreground tabular-nums">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
            <div className="font-bold text-[15px] text-foreground mb-4">Top 10 Products by Revenue</div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProducts} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={11} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} width={170} tickLine={false} axisLine={false} />
                  <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))" }} />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="font-bold text-[15px] text-foreground mb-4">Category Revenue · by Buyer Segment</div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryBreakdown} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="category" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="retail" stackId="a" fill="hsl(var(--primary))" radius={[0,0,0,0]} />
                <Bar dataKey="hospitality" stackId="a" fill="hsl(var(--primary-glow))" />
                <Bar dataKey="qsr" stackId="a" fill="hsl(var(--warning))" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}
