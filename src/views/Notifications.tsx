"use client";

import { Topbar } from "@/components/portal/Topbar";
import { notifications } from "@/data/seed";
import { Bell, Package, ShieldCheck, Filter, CheckCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const TABS = ["All", "Orders", "Approvals", "System"] as const;
type Tab = typeof TABS[number];

const iconFor = (k: string) => k === "order" ? Package : k === "approval" ? ShieldCheck : Bell;
const tintFor = (k: string) =>
  k === "order" ? "bg-primary-light text-primary" :
  k === "approval" ? "bg-success-light text-success" :
  "bg-info-light text-info";

export default function Notifications() {
  const [tab, setTab] = useState<Tab>("All");
  const [items, setItems] = useState(notifications);

  const filtered = useMemo(() => {
    if (tab === "All") return items;
    if (tab === "Orders") return items.filter(i => i.kind === "order");
    if (tab === "Approvals") return items.filter(i => i.kind === "approval");
    return items.filter(i => i.kind === "system");
  }, [items, tab]);

  const counts = {
    All: items.filter(i => i.unread).length,
    Orders: items.filter(i => i.kind === "order" && i.unread).length,
    Approvals: items.filter(i => i.kind === "approval" && i.unread).length,
    System: items.filter(i => i.kind === "system" && i.unread).length,
  };

  const markAllRead = () => setItems(items.map(i => ({ ...i, unread: false })));

  return (
    <>
      <Topbar
        title="Notifications"
        subtitle={`${counts.All} unread · stay on top of your store`}
      />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 max-w-5xl w-full min-w-0">
        {/* Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-5 gap-3">
          <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto bm-scroll">
            <div className="inline-flex p-1 rounded-xl bg-secondary">
              {TABS.map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={cn(
                    "px-3 sm:px-4 py-2 rounded-lg text-[13px] font-medium transition-all flex items-center gap-2 whitespace-nowrap",
                    tab === t ? "bg-card text-foreground shadow-soft" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t}
                  {counts[t] > 0 && (
                    <span className={cn(
                      "inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold",
                      tab === t ? "bg-primary text-primary-foreground" : "bg-muted-foreground/20 text-muted-foreground"
                    )}>{counts[t]}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button onClick={markAllRead} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-[12.5px] font-medium text-foreground hover:bg-secondary border border-border transition-colors">
              <CheckCheck className="h-4 w-4" /> Mark all read
            </button>
            <button className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-[12.5px] font-medium text-foreground hover:bg-secondary border border-border transition-colors">
              <Filter className="h-4 w-4" /> Last 7 days
            </button>
          </div>
        </div>

        {/* List */}
        <div className="space-y-2">
          {filtered.map(n => {
            const Icon = iconFor(n.kind);
            return (
              <div
                key={n.id}
                className={cn(
                  "group flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border transition-all cursor-pointer",
                  n.unread
                    ? "bg-primary-light/40 border-primary/15 border-l-[3px] border-l-primary"
                    : "bg-card border-border hover:border-primary/30"
                )}
              >
                <div className={cn("h-9 w-9 sm:h-10 sm:w-10 rounded-full grid place-items-center shrink-0", tintFor(n.kind))}>
                  <Icon className="h-[18px] w-[18px]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-[13.5px] sm:text-[14px] text-foreground min-w-0 break-words">
                      {n.title}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {n.unread && <span className="mt-1 h-2 w-2 rounded-full bg-primary" />}
                      <span className="text-[10.5px] sm:text-[11.5px] text-muted-foreground whitespace-nowrap">{n.time}</span>
                    </div>
                  </div>
                  <p className="text-[12.5px] sm:text-[13px] text-muted-foreground mt-0.5 break-words">{n.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
