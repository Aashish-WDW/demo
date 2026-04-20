"use client";

import { Topbar } from "@/components/portal/Topbar";
import { formatINR } from "@/data/seed";
import { Plus, Search, Filter, Edit, Copy, MoreVertical, CheckCircle2, PauseCircle, Download, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { ProductForm } from "@/components/portal/ProductForm";
import { useProducts, productStore } from "@/store/products";
import { toast } from "sonner";

export default function Products() {
  const products = useProducts();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (searchParams.get("add") === "1") {
      setDrawerOpen(true);
      router.replace("/products", { scroll: false });
    }
  }, [searchParams, router]);

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];
  const filtered = useMemo(() =>
    products.filter(p =>
      (cat === "All" || p.category === cat) &&
      (q === "" || p.name.toLowerCase().includes(q.toLowerCase()) || p.sku.toLowerCase().includes(q.toLowerCase()))
    ), [products, q, cat]);

  const toggle = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const selectAll = () => setSelected(filtered.map(p => p.id));
  const clearSel = () => setSelected([]);

  const bulkPublish = () => {
    productStore.updateStatus(selected, "active");
    toast.success(`${selected.length} product${selected.length > 1 ? "s" : ""} published`);
    clearSel();
  };
  const bulkDeactivate = () => {
    productStore.updateStatus(selected, "inactive");
    toast.success(`${selected.length} product${selected.length > 1 ? "s" : ""} deactivated`);
    clearSel();
  };
  const exportCSV = () => {
    const rows = (selected.length ? products.filter(p => selected.includes(p.id)) : filtered);
    const header = ["ID","SKU","Name","Category","Price","MRP","GST","MOQ","Stock","Status"];
    const csv = [header, ...rows.map(p => [p.id, p.sku, `"${p.name.replace(/"/g, '""')}"`, p.category, p.price, p.mrp, p.gst, p.moq, p.stock, p.status])]
      .map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bazar-mela-products-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${rows.length} product${rows.length > 1 ? "s" : ""} as CSV`);
  };

  return (
    <>
      <Topbar
        title="Products"
        subtitle={`${products.length} listings · ${products.filter(p=>p.status==="active").length} active`}
        actions={
          <button onClick={() => setDrawerOpen(true)} className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow hover:opacity-95 transition-opacity">
            <Plus className="h-4 w-4" /> New Product
          </button>
        }
      />

      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
        {/* Filters */}
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name or SKU…"
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40" />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map(c => (
              <button key={c} onClick={() => setCat(c)} className={cn(
                "h-10 px-4 rounded-lg text-[13px] font-medium border whitespace-nowrap transition-all",
                cat === c ? "bg-primary text-primary-foreground border-primary shadow-soft" : "bg-card border-border text-foreground hover:border-primary/40"
              )}>{c}</button>
            ))}
          </div>
          <button onClick={exportCSV} className="ml-auto inline-flex items-center gap-2 h-10 px-3 rounded-lg text-[13px] font-medium text-foreground hover:bg-secondary border border-border">
            <Download className="h-4 w-4" /> Export CSV
          </button>
        </div>

        {/* Bulk action bar */}
        {selected.length > 0 && (
          <div className="mb-4 flex items-center gap-2 flex-wrap rounded-xl border border-primary/30 bg-primary-light/40 px-3 py-2.5 animate-fade-in">
            <span className="text-[13px] font-semibold text-foreground">{selected.length} selected</span>
            <button onClick={selectAll} className="text-[12px] font-medium text-primary hover:underline">Select all {filtered.length}</button>
            <div className="ml-auto flex items-center gap-2 flex-wrap">
              <button onClick={bulkPublish} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-success text-success-foreground text-[12.5px] font-semibold hover:opacity-90"><CheckCircle2 className="h-3.5 w-3.5" /> Publish</button>
              <button onClick={bulkDeactivate} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-warning text-warning-foreground text-[12.5px] font-semibold hover:opacity-90"><PauseCircle className="h-3.5 w-3.5" /> Deactivate</button>
              <button onClick={exportCSV} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border bg-card text-[12.5px] font-semibold hover:bg-secondary"><Download className="h-3.5 w-3.5" /> Export</button>
              <button onClick={clearSel} className="h-9 w-9 grid place-items-center rounded-lg hover:bg-secondary"><X className="h-4 w-4" /></button>
            </div>
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(p => {
              const stockPct = (p.stock / p.max) * 100;
              const stockColor = stockPct > 50 ? "bg-success" : stockPct > 20 ? "bg-warning" : "bg-destructive";
              const isSelected = selected.includes(p.id);
              return (
                <div key={p.id} className={cn(
                  "group relative rounded-xl border bg-card overflow-hidden hover:shadow-elevated hover:-translate-y-0.5 transition-all",
                  isSelected ? "border-primary ring-2 ring-primary/30" : "border-border"
                )}>
                  {/* Checkbox */}
                  <label className="absolute top-3 left-3 z-10 h-6 w-6 grid place-items-center rounded-md bg-card/95 border border-border cursor-pointer hover:border-primary">
                    <input type="checkbox" checked={isSelected} onChange={() => toggle(p.id)} className="h-3.5 w-3.5 accent-primary" />
                  </label>
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary-light to-secondary grid place-items-center text-7xl relative overflow-hidden">
                    {p.thumbnail ? (
                      <img src={p.thumbnail} alt={p.name} className="absolute inset-0 h-full w-full object-cover" />
                    ) : (
                      <span>{p.image}</span>
                    )}
                    <span className={cn(
                      "absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide",
                      p.status === "active" ? "bg-success text-success-foreground" :
                      p.status === "draft" ? "bg-warning text-warning-foreground" : "bg-muted text-muted-foreground"
                    )}>{p.status}</span>
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                      <button className="h-8 w-8 grid place-items-center rounded-lg bg-card/95 backdrop-blur border border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"><Edit className="h-3.5 w-3.5" /></button>
                      <button className="h-8 w-8 grid place-items-center rounded-lg bg-card/95 backdrop-blur border border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"><Copy className="h-3.5 w-3.5" /></button>
                      <button className="h-8 w-8 grid place-items-center rounded-lg bg-card/95 backdrop-blur border border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"><MoreVertical className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] text-muted-foreground font-mono">{p.sku}</div>
                    <div className="font-semibold text-[14px] text-foreground line-clamp-2 mt-0.5 min-h-[40px]">{p.name}</div>
                    <div className="flex items-baseline gap-2 mt-2">
                      <div className="text-[18px] font-bold text-foreground">{formatINR(p.price)}</div>
                      <div className="text-[12px] text-muted-foreground line-through">{formatINR(p.mrp)}</div>
                      <div className="ml-auto text-[11px] text-muted-foreground">MOQ {p.moq}</div>
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-[11px] text-muted-foreground">
                      <span className="px-1.5 py-0.5 rounded bg-secondary">GST {p.gst}%</span>
                      <span>·</span>
                      <span>{p.category}</span>
                    </div>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="text-muted-foreground">Stock</span>
                        <span className="font-semibold text-foreground">{p.stock} units</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className={cn("h-full rounded-full transition-all", stockColor)} style={{ width: `${stockPct}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : products.length === 0 ? (
          <EmptyState
            title="No products yet"
            body="Add your first product to start selling on Bazar Mela. We'll review listings within 24–48 hours."
            cta="Add your first product"
            onCta={() => setDrawerOpen(true)}
          />
        ) : (
          <div className="py-20 text-center">
            <div className="text-5xl mb-3">🔍</div>
            <div className="font-semibold text-foreground">No products match your filters</div>
            <div className="text-sm text-muted-foreground mt-1">Try a different search or clear category filters.</div>
            <button onClick={() => { setQ(""); setCat("All"); }} className="mt-4 h-9 px-4 rounded-lg border border-border bg-card text-[13px] font-medium hover:bg-secondary">Clear filters</button>
          </div>
        )}
      </div>

      {/* Drawer */}
      {drawerOpen && (
        <>
          <div className="fixed inset-0 bg-foreground/40 z-40 animate-fade-in" onClick={() => setDrawerOpen(false)} />
          <aside className="fixed top-0 right-0 bottom-0 w-full sm:max-w-[640px] bg-card z-50 shadow-floating animate-slide-in-right">
            <ProductForm onClose={() => setDrawerOpen(false)} />
          </aside>
        </>
      )}
    </>
  );
}

function EmptyState({ title, body, cta, onCta }: { title: string; body: string; cta: string; onCta: () => void }) {
  return (
    <div className="py-16 px-6 text-center rounded-2xl border-2 border-dashed border-border bg-card/50">
      <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-primary grid place-items-center shadow-glow text-3xl mb-4">📦</div>
      <div className="text-[18px] font-bold text-foreground">{title}</div>
      <div className="text-[13.5px] text-muted-foreground mt-1.5 max-w-md mx-auto">{body}</div>
      <button onClick={onCta} className="mt-5 inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow">
        <Plus className="h-4 w-4" /> {cta}
      </button>
    </div>
  );
}
