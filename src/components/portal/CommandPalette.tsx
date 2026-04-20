"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Package, ShoppingCart, Building2, ArrowRight, Command as CmdIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useProducts } from "@/store/products";
import { orders, formatINR } from "@/data/seed";
import { cn } from "@/lib/utils";

type Item = {
  kind: "product" | "order" | "buyer";
  id: string;
  title: string;
  subtitle: string;
  to: string;
};

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const products = useProducts();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);

  const items: Item[] = useMemo(() => {
    const ql = q.trim().toLowerCase();
    const productItems: Item[] = products.map(p => ({
      kind: "product",
      id: p.id,
      title: p.name,
      subtitle: `${p.sku} · ${p.category} · ${formatINR(p.price)}`,
      to: "/products",
    }));
    const orderItems: Item[] = orders.map(o => ({
      kind: "order",
      id: o.id,
      title: `${o.id} · ${o.buyer}`,
      subtitle: `${o.items} items · ${formatINR(o.value)} · ${o.status}`,
      to: `/orders/${o.id}`,
    }));
    const buyerMap = new Map<string, Item>();
    orders.forEach(o => {
      if (!buyerMap.has(o.buyer)) {
        buyerMap.set(o.buyer, {
          kind: "buyer",
          id: o.buyer,
          title: o.buyer,
          subtitle: `${o.buyerType} buyer`,
          to: "/orders",
        });
      }
    });
    const all = [...productItems, ...orderItems, ...Array.from(buyerMap.values())];
    if (!ql) return all.slice(0, 12);
    return all.filter(i =>
      i.title.toLowerCase().includes(ql) || i.subtitle.toLowerCase().includes(ql) || i.id.toLowerCase().includes(ql)
    ).slice(0, 30);
  }, [q, products]);

  useEffect(() => { setActive(0); }, [q, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => Math.min(a + 1, items.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
      else if (e.key === "Enter" && items[active]) {
        e.preventDefault();
        router.push(items[active].to);
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, items, active, router, onClose]);

  if (!open) return null;

  const groups: { label: string; kind: Item["kind"]; icon: any }[] = [
    { label: "Products", kind: "product", icon: Package },
    { label: "Orders",   kind: "order",   icon: ShoppingCart },
    { label: "Buyers",   kind: "buyer",   icon: Building2 },
  ];

  let runningIndex = 0;

  return (
    <div className="fixed inset-0 z-[120] grid place-items-start sm:place-items-center pt-20 sm:pt-0 px-4 animate-fade-in">
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl rounded-2xl bg-card border border-border shadow-floating overflow-hidden">
        <div className="flex items-center gap-3 px-4 h-14 border-b border-border">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, orders, buyers…"
            className="flex-1 h-full bg-transparent text-[14px] focus:outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 h-6 rounded bg-secondary border border-border text-[10.5px] font-semibold text-muted-foreground">ESC</kbd>
        </div>

        <div className="max-h-[420px] overflow-y-auto bm-scroll">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <div className="text-3xl mb-2">🔎</div>
              <div className="text-[13px] font-semibold text-foreground">No matches</div>
              <div className="text-[11.5px] text-muted-foreground mt-0.5">Try a SKU, order ID or buyer name.</div>
            </div>
          ) : (
            groups.map(g => {
              const list = items.filter(i => i.kind === g.kind);
              if (list.length === 0) return null;
              const Icon = g.icon;
              return (
                <div key={g.kind} className="py-2">
                  <div className="px-4 py-1 text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground">{g.label}</div>
                  <ul>
                    {list.map(it => {
                      const idx = runningIndex++;
                      const isActive = idx === active;
                      return (
                        <li key={`${g.kind}-${it.id}`}>
                          <button
                            onMouseEnter={() => setActive(idx)}
                            onClick={() => { router.push(it.to); onClose(); }}
                            className={cn(
                              "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                              isActive ? "bg-primary-light" : "hover:bg-secondary/60"
                            )}
                          >
                            <div className={cn(
                              "h-8 w-8 rounded-lg grid place-items-center shrink-0",
                              isActive ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                            )}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-[13px] font-semibold text-foreground truncate">{it.title}</div>
                              <div className="text-[11px] text-muted-foreground truncate">{it.subtitle}</div>
                            </div>
                            <ArrowRight className={cn("h-3.5 w-3.5 shrink-0", isActive ? "text-primary" : "text-muted-foreground/40")} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })
          )}
        </div>

        <div className="px-4 h-10 border-t border-border bg-secondary/40 flex items-center justify-between text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1"><kbd className="px-1 h-4 rounded bg-card border border-border font-semibold">↑</kbd><kbd className="px-1 h-4 rounded bg-card border border-border font-semibold">↓</kbd> navigate</span>
            <span className="inline-flex items-center gap-1"><kbd className="px-1 h-4 rounded bg-card border border-border font-semibold">↵</kbd> open</span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1"><CmdIcon className="h-3 w-3" /> K to toggle</span>
        </div>
      </div>
    </div>
  );
}
