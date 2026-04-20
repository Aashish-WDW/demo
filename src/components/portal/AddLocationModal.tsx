"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Plus, X, Building2, Truck, Store, Warehouse as WarehouseIcon } from "lucide-react";
import { toast } from "sonner";
import { locationStore, locationSchema, type LocationType } from "@/store/locations";
import { productStore } from "@/store/products";

const TYPE_META: Record<LocationType, { label: string; icon: typeof Building2 }> = {
  warehouse: { label: "Warehouse", icon: WarehouseIcon },
  store: { label: "Store", icon: Store },
  "3pl": { label: "3PL", icon: Truck },
};

export function AddLocationModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    name: "",
    type: "warehouse" as LocationType,
    address: "",
    city: "",
    state: "",
    pincode: "",
    contactName: "",
    contactPhone: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as string]) setErrors((e) => { const n = { ...e }; delete n[k as string]; return n; });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = locationSchema.safeParse(form);
    if (!result.success) {
      const next: Record<string, string> = {};
      result.error.issues.forEach((i) => { const k = i.path[0] as string; if (k && !next[k]) next[k] = i.message; });
      setErrors(next);
      toast.error("Please fix the errors below");
      return;
    }
    setSubmitting(true);
    const loc = locationStore.add(result.data);
    productStore.initLocation(loc.id);
    toast.success(`${loc.name} added`, { description: "It is now your active location." });
    setSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-foreground/40 backdrop-blur-sm animate-fade-in">
      <form
        onSubmit={submit}
        className="w-full max-w-xl bg-card rounded-2xl border border-border shadow-floating max-h-[92vh] overflow-y-auto bm-scroll"
      >
        <div className="sticky top-0 bg-card border-b border-border px-5 py-3.5 flex items-center justify-between">
          <div>
            <div className="font-bold text-[15px] text-foreground">Add new location</div>
            <div className="text-[11.5px] text-muted-foreground">Stock will start at 0 — set it on the warehouse table.</div>
          </div>
          <button type="button" onClick={onClose} className="h-8 w-8 grid place-items-center rounded-lg hover:bg-secondary text-muted-foreground" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 py-5 space-y-4">
          <Field label="Location name *" error={errors.name}>
            <input value={form.name} onChange={(e) => set("name", e.target.value)} maxLength={60} placeholder="e.g. Pune Distribution Centre" className={input(!!errors.name)} />
          </Field>

          <Field label="Type *" error={errors.type}>
            <div className="grid grid-cols-3 gap-2">
              {(["warehouse", "store", "3pl"] as LocationType[]).map((t) => {
                const meta = TYPE_META[t];
                const Icon = meta.icon;
                const active = form.type === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => set("type", t)}
                    className={cn(
                      "flex flex-col items-center gap-1 py-3 rounded-lg border transition-all",
                      active ? "border-primary bg-primary-light" : "border-border bg-card hover:border-primary/30",
                    )}
                  >
                    <Icon className={cn("h-4 w-4", active ? "text-primary" : "text-muted-foreground")} />
                    <span className={cn("text-[12px] font-semibold", active ? "text-primary" : "text-foreground")}>{meta.label}</span>
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label="Address *" error={errors.address}>
            <textarea value={form.address} onChange={(e) => set("address", e.target.value)} maxLength={200} rows={2} placeholder="Building, street, area" className={cn(input(!!errors.address), "h-auto py-2 resize-none")} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="City *" error={errors.city}>
              <input value={form.city} onChange={(e) => set("city", e.target.value)} maxLength={50} placeholder="Pune" className={input(!!errors.city)} />
            </Field>
            <Field label="State *" error={errors.state}>
              <input value={form.state} onChange={(e) => set("state", e.target.value)} maxLength={50} placeholder="Maharashtra" className={input(!!errors.state)} />
            </Field>
          </div>

          <Field label="Pincode *" error={errors.pincode}>
            <input value={form.pincode} onChange={(e) => set("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="411001" className={input(!!errors.pincode)} />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Contact name *" error={errors.contactName}>
              <input value={form.contactName} onChange={(e) => set("contactName", e.target.value)} maxLength={60} placeholder="Site manager" className={input(!!errors.contactName)} />
            </Field>
            <Field label="Contact phone *" error={errors.contactPhone}>
              <input value={form.contactPhone} onChange={(e) => set("contactPhone", e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="tel" placeholder="9876543210" className={input(!!errors.contactPhone)} />
            </Field>
          </div>
        </div>

        <div className="sticky bottom-0 bg-card border-t border-border px-5 py-3 flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="h-10 px-4 rounded-lg text-[13px] font-semibold text-foreground hover:bg-secondary transition-colors">Cancel</button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg bg-gradient-primary text-primary-foreground text-[13px] font-semibold shadow-glow hover:opacity-95 transition-opacity disabled:opacity-60"
          >
            <Plus className="h-4 w-4" /> Add location
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[11.5px] font-semibold text-foreground mb-1.5">{label}</div>
      {children}
      {error && <div className="mt-1 text-[11.5px] text-destructive">{error}</div>}
    </label>
  );
}

function input(hasError: boolean) {
  return cn(
    "w-full h-10 px-3 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 transition-colors",
    hasError ? "border-destructive/60 focus:ring-destructive/15" : "border-border focus:ring-primary/15 focus:border-primary/40",
  );
}
