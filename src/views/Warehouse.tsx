"use client";

import { Topbar } from "@/components/portal/Topbar";
import { useProducts, productStore, getStockAt } from "@/store/products";
import { useLocations, locationStore, type LocationType } from "@/store/locations";
import { formatINR } from "@/data/seed";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Search, Warehouse as WarehouseIcon, AlertTriangle, PackageCheck, Boxes, Plus, MapPin, Building2, Truck, Store, Check, ChevronDown, Pencil } from "lucide-react";
import { toast } from "sonner";
import { AddLocationModal } from "@/components/portal/AddLocationModal";

type StockLevel = "all" | "low" | "ok" | "out";

const TYPE_META: Record<LocationType, { label: string; icon: typeof Building2; tint: string }> = {
  warehouse: { label: "Warehouse", icon: WarehouseIcon, tint: "bg-primary-light text-primary" },
  store: { label: "Store", icon: Store, tint: "bg-success-light text-success" },
  "3pl": { label: "3PL", icon: Truck, tint: "bg-info-light text-info" },
};

export default function Warehouse() {
  const products = useProducts();
  const { locations, activeId, activeLocation } = useLocations();
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<StockLevel>("all");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<{ productId: string; value: string } | null>(null);

  const enriched = useMemo(() => products.map((p) => {
    const stock = getStockAt(p, activeId);
    const pct = p.max ? (stock / p.max) * 100 : 0;
    const tier: "out" | "low" | "ok" =
      stock === 0 ? "out" : pct <= 20 ? "low" : "ok";
    return { ...p, stock, pct, tier };
  }), [products, activeId]);

  const totals = useMemo(() => ({
    units: enriched.reduce((s, p) => s + p.stock, 0),
    skus: enriched.length,
    low: enriched.filter((p) => p.tier === "low").length,
    out: enriched.filter((p) => p.tier === "out").length,
    value: enriched.reduce((s, p) => s + p.stock * p.price, 0),
  }), [enriched]);

  const rows = useMemo(() => enriched.filter((p) => {
    if (level !== "all" && p.tier !== level) return false;
    if (q && !p.name.toLowerCase().includes(q.toLowerCase()) && !p.sku.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [enriched, level, q]);

  const commitStock = () => {
    if (!editing) return;
    const v = parseInt(editing.value, 10);
    if (Number.isNaN(v) || v < 0) {
      toast.error("Enter a valid stock count");
      setEditing(null);
      return;
    }
    productStore.setStockAtLocation(editing.productId, activeId, v);
    toast.success("Stock updated");
    setEditing(null);
  };

  return (
    <>
      <Topbar title="Warehouse" subtitle={`${totals.skus} SKUs · ${totals.units.toLocaleString("en-IN")} units in stock`} />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 space-y-5">
        {/* Location switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="relative">
            <button
              onClick={() => setPickerOpen((o) => !o)}
              className="inline-flex items-center gap-2.5 h-11 pl-2 pr-3 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors min-w-[260px] text-left"
            >
              <span className={cn("h-7 w-7 rounded-lg grid place-items-center shrink-0", activeLocation && TYPE_META[activeLocation.type].tint)}>
                {activeLocation && (() => { const I = TYPE_META[activeLocation.type].icon; return <I className="h-3.5 w-3.5" />; })()}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[10px] uppercase tracking-wider font-bold text-muted-foreground leading-none">Active location</span>
                <span className="block text-[13.5px] font-semibold text-foreground truncate leading-tight mt-0.5">{activeLocation?.name ?? "No location"}</span>
              </span>
              <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", pickerOpen && "rotate-180")} />
            </button>
            {pickerOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setPickerOpen(false)} />
                <div className="absolute z-40 mt-1.5 w-[320px] rounded-xl border border-border bg-card shadow-elevated overflow-hidden animate-fade-in">
                  <div className="p-1.5 max-h-[280px] overflow-y-auto bm-scroll">
                    {locations.map((l) => {
                      const meta = TYPE_META[l.type];
                      const Icon = meta.icon;
                      const isActive = l.id === activeId;
                      return (
                        <button
                          key={l.id}
                          onClick={() => { locationStore.setActive(l.id); setPickerOpen(false); }}
                          className={cn(
                            "w-full flex items-center gap-3 p-2.5 rounded-lg text-left transition-colors",
                            isActive ? "bg-primary-light" : "hover:bg-secondary/60",
                          )}
                        >
                          <span className={cn("h-9 w-9 rounded-lg grid place-items-center shrink-0", meta.tint)}>
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-[13px] font-semibold text-foreground truncate">{l.name}</span>
                            <span className="block text-[11px] text-muted-foreground truncate">{l.city}, {l.state} · {meta.label}</span>
                          </span>
                          {isActive && <Check className="h-4 w-4 text-primary shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => { setPickerOpen(false); setAddOpen(true); }}
                    className="w-full flex items-center justify-center gap-1.5 h-11 border-t border-border bg-secondary/40 hover:bg-secondary text-[13px] font-semibold text-primary transition-colors"
                  >
                    <Plus className="h-4 w-4" /> Add new location
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {activeLocation && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {activeLocation.city}, {activeLocation.state} · {activeLocation.pincode}
              </span>
            )}
            <button
              onClick={() => setAddOpen(true)}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-gradient-primary text-primary-foreground text-[13px] font-semibold shadow-glow hover:opacity-95 transition-opacity"
            >
              <Plus className="h-4 w-4" /> Add location
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Stat icon={Boxes} label="Units (this location)" value={totals.units.toLocaleString("en-IN")} />
          <Stat icon={WarehouseIcon} label="Inventory value" value={formatINR(totals.value)} />
          <Stat icon={AlertTriangle} label="Low stock" value={String(totals.low)} tone="warning" />
          <Stat icon={PackageCheck} label="Out of stock" value={String(totals.out)} tone="destructive" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 sm:min-w-[240px] sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search SKU or product…"
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40" />
          </div>
          <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto bm-scroll">
            <div className="flex gap-2 min-w-max">
              {([
                ["all", "All"],
                ["low", "Low stock"],
                ["out", "Out of stock"],
                ["ok", "Healthy"],
              ] as const).map(([k, l]) => (
                <button key={k} onClick={() => setLevel(k as StockLevel)} className={cn(
                  "h-10 px-4 rounded-lg text-[13px] font-medium border whitespace-nowrap transition-all",
                  level === k ? "bg-primary text-primary-foreground border-primary shadow-soft" : "bg-card border-border text-foreground hover:border-primary/40"
                )}>{l}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block rounded-xl border border-border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-left px-4 py-3">SKU</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-right px-4 py-3 w-[140px]">Stock</th>
                <th className="text-right px-4 py-3">Capacity</th>
                <th className="text-left px-4 py-3 w-[200px]">Level</th>
                <th className="text-right px-4 py-3">Value</th>
                <th className="text-center px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((p) => {
                const isEditing = editing?.productId === p.id;
                return (
                  <tr key={p.id} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary-light to-secondary grid place-items-center text-xl overflow-hidden">
                          {p.thumbnail ? <img src={p.thumbnail} alt="" className="h-full w-full object-cover" /> : p.image}
                        </div>
                        <div className="font-medium text-foreground line-clamp-1">{p.name}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{p.sku}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.category}</td>
                    <td className="px-4 py-3 text-right">
                      {isEditing ? (
                        <input
                          autoFocus
                          type="number"
                          min={0}
                          value={editing!.value}
                          onChange={(e) => setEditing({ productId: p.id, value: e.target.value })}
                          onBlur={commitStock}
                          onKeyDown={(e) => { if (e.key === "Enter") commitStock(); if (e.key === "Escape") setEditing(null); }}
                          className="w-20 h-8 px-2 rounded-md border border-primary/40 bg-background text-right text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      ) : (
                        <button
                          onClick={() => setEditing({ productId: p.id, value: String(p.stock) })}
                          className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary transition-colors group"
                        >
                          {p.stock}
                          <Pencil className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right text-muted-foreground">{p.max}</td>
                    <td className="px-4 py-3">
                      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className={cn("h-full rounded-full",
                          p.tier === "ok" ? "bg-success" : p.tier === "low" ? "bg-warning" : "bg-destructive"
                        )} style={{ width: `${Math.min(100, p.pct)}%` }} />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatINR(p.stock * p.price)}</td>
                    <td className="px-4 py-3 text-center">
                      <StockBadge tier={p.tier} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {rows.map((p) => (
            <div key={p.id} className="rounded-xl border border-border bg-card p-3">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary-light to-secondary grid place-items-center text-2xl shrink-0 overflow-hidden">
                  {p.thumbnail ? <img src={p.thumbnail} alt="" className="h-full w-full object-cover" /> : p.image}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[13.5px] text-foreground line-clamp-1">{p.name}</div>
                  <div className="font-mono text-[11px] text-muted-foreground">{p.sku} · {p.category}</div>
                </div>
                <StockBadge tier={p.tier} />
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px]">
                <span className="text-muted-foreground">Stock</span>
                <button
                  onClick={() => setEditing({ productId: p.id, value: String(p.stock) })}
                  className="font-semibold text-foreground inline-flex items-center gap-1 hover:text-primary"
                >
                  {p.stock} / {p.max} units <Pencil className="h-3 w-3" />
                </button>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-secondary overflow-hidden">
                <div className={cn("h-full rounded-full",
                  p.tier === "ok" ? "bg-success" : p.tier === "low" ? "bg-warning" : "bg-destructive"
                )} style={{ width: `${Math.min(100, p.pct)}%` }} />
              </div>
              <div className="mt-2 text-[12px] text-right text-muted-foreground">Value: <span className="font-semibold text-foreground tabular-nums">{formatINR(p.stock * p.price)}</span></div>
            </div>
          ))}
        </div>

        {rows.length === 0 && (
          <div className="py-20 text-center">
            <div className="text-5xl mb-3">📦</div>
            <div className="font-semibold text-foreground">No stock matches these filters</div>
            <div className="text-sm text-muted-foreground mt-1">Try a different search or stock level.</div>
          </div>
        )}
      </div>

      {addOpen && <AddLocationModal onClose={() => setAddOpen(false)} />}
    </>
  );
}

function Stat({ icon: Icon, label, value, tone }: { icon: any; label: string; value: string; tone?: "warning" | "destructive" }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground text-[11.5px] font-semibold uppercase tracking-wide">
        <Icon className={cn("h-3.5 w-3.5",
          tone === "warning" ? "text-warning" : tone === "destructive" ? "text-destructive" : "text-primary"
        )} />
        {label}
      </div>
      <div className="mt-2 text-[20px] font-bold text-foreground">{value}</div>
    </div>
  );
}

function StockBadge({ tier }: { tier: "ok" | "low" | "out" }) {
  const map = {
    ok: { label: "In stock", cls: "bg-success-light text-success border-success/20" },
    low: { label: "Low", cls: "bg-warning-light text-warning border-warning/20" },
    out: { label: "Out", cls: "bg-destructive/10 text-destructive border-destructive/20" },
  } as const;
  const m = map[tier];
  return <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full border text-[10.5px] font-bold uppercase tracking-wide", m.cls)}>{m.label}</span>;
}

/* Add Location Modal moved to src/components/portal/AddLocationModal.tsx */
