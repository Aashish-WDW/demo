"use client";

import { Topbar } from "@/components/portal/Topbar";
import { approvals, ApprovalStatus } from "@/data/seed";
import { CheckCircle2, Clock, Eye, XCircle, AlertTriangle, FileText, Tag, RefreshCw, Search, ChevronRight, X } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const COLS: { key: ApprovalStatus; label: string; icon: any; tint: string; bg: string }[] = [
  { key: "submitted", label: "Submitted", icon: Clock, tint: "text-info", bg: "bg-info-light" },
  { key: "review",    label: "Under Review", icon: Eye, tint: "text-indigo", bg: "bg-indigo-light" },
  { key: "approved",  label: "Approved", icon: CheckCircle2, tint: "text-success", bg: "bg-success-light" },
  { key: "rejected",  label: "Rejected", icon: XCircle, tint: "text-destructive", bg: "bg-destructive/10" },
];

const TYPES = ["All", "Product Listing", "Price Change", "Document"] as const;
type TypeFilter = typeof TYPES[number];

const typeIcon = (t: string) => t === "Document" ? FileText : Tag;

export default function Approvals() {
  const [selected, setSelected] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [type, setType] = useState<TypeFilter>("All");
  const [view, setView] = useState<"board" | "list">("board");

  const filtered = useMemo(() =>
    approvals.filter(a =>
      (type === "All" || a.type === type) &&
      (q === "" || a.item.toLowerCase().includes(q.toLowerCase()) || a.id.toLowerCase().includes(q.toLowerCase()))
    ), [q, type]);

  const detail = approvals.find(a => a.id === selected);

  const counts = COLS.map(c => ({
    ...c,
    count: filtered.filter(a => a.status === c.key).length,
  }));

  return (
    <>
      <Topbar title="Approvals" subtitle="Track every listing and document submitted for review" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 space-y-5">
        {/* KPI strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {counts.map(c => {
            const Icon = c.icon;
            return (
              <button
                key={c.key}
                onClick={() => setView("board")}
                className="text-left rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-elevated transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className={cn("h-9 w-9 rounded-lg grid place-items-center", c.bg)}>
                    <Icon className={cn("h-4 w-4", c.tint)} />
                  </div>
                  <div className="text-[22px] font-bold text-foreground leading-none">{c.count}</div>
                </div>
                <div className="mt-3 text-[12px] font-semibold text-muted-foreground uppercase tracking-wide">{c.label}</div>
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 sm:min-w-[240px] sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search by ID or item name…"
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40"
            />
          </div>
          <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto bm-scroll">
            <div className="flex gap-2 min-w-max">
              {TYPES.map(t => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={cn(
                    "h-10 px-3.5 rounded-lg text-[12.5px] font-medium border whitespace-nowrap transition-all",
                    type === t ? "bg-primary text-primary-foreground border-primary shadow-soft" : "bg-card border-border text-foreground hover:border-primary/40"
                  )}
                >{t}</button>
              ))}
            </div>
          </div>
          <div className="hidden sm:inline-flex p-0.5 rounded-lg bg-secondary">
            <button onClick={() => setView("board")} className={cn("px-3 h-9 rounded-md text-[12.5px] font-semibold transition-colors", view === "board" ? "bg-card text-foreground shadow-soft" : "text-muted-foreground")}>Board</button>
            <button onClick={() => setView("list")} className={cn("px-3 h-9 rounded-md text-[12.5px] font-semibold transition-colors", view === "list" ? "bg-card text-foreground shadow-soft" : "text-muted-foreground")}>List</button>
          </div>
        </div>

        {/* Board view */}
        {view === "board" && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {COLS.map(col => {
              const items = filtered.filter(a => a.status === col.key);
              const Icon = col.icon;
              return (
                <div key={col.key} className="rounded-xl bg-secondary/40 border border-border/60 p-3 flex flex-col">
                  <div className="flex items-center justify-between px-1.5 py-1.5 mb-2">
                    <div className="flex items-center gap-2">
                      <div className={cn("h-7 w-7 rounded-lg grid place-items-center", col.bg)}>
                        <Icon className={cn("h-3.5 w-3.5", col.tint)} />
                      </div>
                      <div className="font-semibold text-[13px] text-foreground">{col.label}</div>
                    </div>
                    <span className="text-[11px] font-bold text-muted-foreground bg-card border border-border rounded-full px-2 py-0.5">{items.length}</span>
                  </div>
                  <div className="space-y-2 min-h-[120px]">
                    {items.map(a => {
                      const T = typeIcon(a.type);
                      const isSel = selected === a.id;
                      return (
                        <button
                          key={a.id}
                          onClick={() => setSelected(a.id)}
                          className={cn(
                            "w-full text-left rounded-lg bg-card border p-3 hover:shadow-elevated hover:-translate-y-0.5 transition-all",
                            isSel ? "border-primary ring-2 ring-primary/20" : "border-border"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[10px] font-mono text-muted-foreground">{a.id}</span>
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                              <T className="h-3 w-3" /> {a.type}
                            </span>
                          </div>
                          <div className="font-semibold text-[13.5px] text-foreground line-clamp-2">{a.item}</div>
                          <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                            <span>{a.date}</span>
                            <span className="truncate ml-2">{a.reviewer ?? "Unassigned"}</span>
                          </div>
                        </button>
                      );
                    })}
                    {items.length === 0 && (
                      <div className="text-center text-[12px] text-muted-foreground py-8 border border-dashed border-border/60 rounded-lg">No items</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* List view */}
        {view === "list" && (
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="hidden md:grid grid-cols-[100px_1fr_140px_140px_120px_40px] px-4 py-2.5 bg-secondary/60 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <div>ID</div><div>Item</div><div>Type</div><div>Reviewer</div><div>Status</div><div></div>
            </div>
            <ul className="divide-y divide-border">
              {filtered.map(a => {
                const col = COLS.find(c => c.key === a.status)!;
                const T = typeIcon(a.type);
                return (
                  <li key={a.id}>
                    <button onClick={() => setSelected(a.id)} className="w-full grid grid-cols-1 md:grid-cols-[100px_1fr_140px_140px_120px_40px] gap-2 md:gap-0 items-center px-4 py-3.5 hover:bg-secondary/40 text-left transition-colors">
                      <div className="text-[11px] font-mono text-muted-foreground">{a.id}</div>
                      <div className="font-semibold text-[13.5px] text-foreground line-clamp-1">{a.item}</div>
                      <div className="text-[12.5px] text-muted-foreground inline-flex items-center gap-1.5"><T className="h-3.5 w-3.5" /> {a.type}</div>
                      <div className="text-[12.5px] text-muted-foreground">{a.reviewer ?? "Unassigned"}</div>
                      <div>
                        <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wide border", col.bg, col.tint, "border-current/20")}>
                          {col.label}
                        </span>
                      </div>
                      <ChevronRight className="hidden md:block h-4 w-4 text-muted-foreground justify-self-end" />
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="py-12 text-center text-muted-foreground text-[13px]">No approvals match your filters</li>
              )}
            </ul>
          </div>
        )}

        {/* Detail panel */}
        {detail && (
          <>
            <div className="fixed inset-0 bg-foreground/40 z-40 animate-fade-in" onClick={() => setSelected(null)} />
            <aside className="fixed top-0 right-0 bottom-0 w-full max-w-[520px] bg-card z-50 shadow-floating animate-slide-in-right flex flex-col">
              <div className="px-5 sm:px-6 py-5 border-b border-border">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-muted-foreground">{detail.id} · {detail.type}</div>
                    <div className="font-bold text-[17px] sm:text-[18px] text-foreground mt-0.5 break-words">{detail.item}</div>
                  </div>
                  <button onClick={() => setSelected(null)} className="h-8 w-8 grid place-items-center rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground shrink-0"><X className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 bm-scroll">
                {detail.status === "approved" && (
                  <div className="rounded-xl bg-success-light border border-success/20 p-4 flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-success">Approved on {detail.date}</div>
                      <div className="text-[13px] text-foreground/70 mt-0.5">Reviewed by {detail.reviewer}. Live in your catalogue.</div>
                    </div>
                  </div>
                )}
                {detail.status === "rejected" && (
                  <div className="rounded-xl bg-destructive/10 border border-destructive/30 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                      <div className="font-semibold text-destructive">Rejected — action required</div>
                    </div>
                    <div className="text-[13px] text-foreground/80">{(detail as any).reason}</div>
                    <button className="mt-3 inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-destructive text-destructive-foreground text-[13px] font-semibold">
                      <RefreshCw className="h-4 w-4" /> Re-submit
                    </button>
                  </div>
                )}

                <div>
                  <div className="font-semibold text-foreground text-[14px] mb-3">Timeline</div>
                  <ol className="relative border-l-2 border-border ml-2 space-y-4">
                    {[
                      { label: "Submitted", date: detail.date, done: true },
                      { label: "Assigned to reviewer", date: detail.reviewer ? detail.date : "—", done: !!detail.reviewer },
                      { label: "Reviewed", date: detail.status !== "submitted" ? detail.date : "—", done: detail.status === "approved" || detail.status === "rejected" || detail.status === "review" },
                      { label: "Decision", date: detail.status === "approved" || detail.status === "rejected" ? detail.date : "—", done: detail.status === "approved" || detail.status === "rejected" },
                    ].map((s, i) => (
                      <li key={i} className="ml-4">
                        <span className={cn(
                          "absolute -left-[9px] h-4 w-4 rounded-full border-2 border-card",
                          s.done ? "bg-primary" : "bg-secondary"
                        )} />
                        <div className={cn("font-medium text-[13px]", s.done ? "text-foreground" : "text-muted-foreground")}>{s.label}</div>
                        <div className="text-[11.5px] text-muted-foreground">{s.date}</div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl border border-border p-4 bg-secondary/40">
                  <div className="text-[12px] text-muted-foreground">Submission summary</div>
                  <div className="text-[13px] text-foreground mt-1">
                    Vendor submitted "{detail.item}" for {detail.type.toLowerCase()} review on {detail.date}.
                    {detail.reviewer && ` Currently with ${detail.reviewer}.`}
                  </div>
                </div>
              </div>
            </aside>
          </>
        )}
      </div>
    </>
  );
}
