"use client";

import { Topbar } from "@/components/portal/Topbar";

import Link from "next/link";
import { ChevronLeft, Keyboard } from "lucide-react";

const GROUPS = [
  {
    label: "Global",
    items: [
      { keys: ["⌘", "K"], action: "Open command palette / global search" },
      { keys: ["?"],       action: "Show keyboard shortcuts" },
      { keys: ["G", "N"],  action: "Go to Notifications" },
      { keys: ["G", "P"],  action: "Go to Products" },
      { keys: ["G", "O"],  action: "Go to Orders" },
      { keys: ["G", "A"],  action: "Go to Analytics" },
    ],
  },
  {
    label: "Products",
    items: [
      { keys: ["N"],       action: "New product" },
      { keys: ["E"],       action: "Edit selected product" },
      { keys: ["X"],       action: "Toggle selection" },
      { keys: ["⌘", "A"],  action: "Select all" },
    ],
  },
  {
    label: "Orders",
    items: [
      { keys: ["⌘", "↵"], action: "Mark as confirmed" },
      { keys: ["P"],       action: "Mark as packed" },
      { keys: ["D"],       action: "Mark as dispatched" },
    ],
  },
];

export default function Shortcuts() {
  return (
    <>
      <Topbar title="Keyboard shortcuts" subtitle="Move faster across Bazar Mela" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 max-w-3xl">
        <Link href="/help" className="inline-flex items-center gap-1 text-[12.5px] font-medium text-muted-foreground hover:text-foreground mb-4">
          <ChevronLeft className="h-3.5 w-3.5" /> Back to Help
        </Link>
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-soft">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-11 w-11 rounded-xl bg-info-light text-info grid place-items-center"><Keyboard className="h-5 w-5" /></div>
            <div>
              <div className="font-bold text-[18px] text-foreground">Keyboard shortcuts</div>
              <div className="text-[12.5px] text-muted-foreground">Press <kbd className="px-1.5 h-5 inline-flex items-center rounded bg-secondary border border-border text-[10.5px] font-bold">⌘ K</kbd> anywhere to open search.</div>
            </div>
          </div>
          <div className="space-y-6">
            {GROUPS.map(g => (
              <section key={g.label}>
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground mb-2">{g.label}</div>
                <ul className="rounded-xl border border-border divide-y divide-border overflow-hidden">
                  {g.items.map(s => (
                    <li key={s.action} className="flex items-center justify-between gap-3 px-4 py-2.5 bg-card">
                      <span className="text-[13px] text-foreground">{s.action}</span>
                      <span className="flex items-center gap-1">
                        {s.keys.map((k, i) => (
                          <kbd key={i} className="px-1.5 h-6 inline-flex items-center rounded bg-secondary border border-border text-[11px] font-bold text-foreground">{k}</kbd>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
