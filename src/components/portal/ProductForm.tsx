"use client";

import { useState } from "react";
import { X, Upload, Info, AlertCircle, CheckCircle2, ArrowLeft, ArrowRight, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { productStore } from "@/store/products";

const CATEGORY_EMOJI: Record<string, string> = {
  "Bakery & Chocolates": "🥐",
  "Dairy": "🧈",
  "Dry Fruits & Nuts": "🥜",
  "Edible Oils": "🫒",
  "Flours": "🌾",
  "Fruits & Vegitables": "🥬",
  "Kitchen Ware": "🍳",
  "Masalas & Salt": "🧂",
  "Pulses": "🫘",
  "Rice & Rice Prodcuts": "🍚",
  "Sauces & Seasonings": "🥫",
  "Sugar": "🍬",
};

const GST_SLABS = [0, 5, 12, 18, 28];
const CATEGORIES = [
  "Bakery & Chocolates",
  "Dairy",
  "Dry Fruits & Nuts",
  "Edible Oils",
  "Flours",
  "Fruits & Vegitables",
  "Kitchen Ware",
  "Masalas & Salt",
  "Pulses",
  "Rice & Rice Prodcuts",
  "Sauces & Seasonings",
  "Sugar",
];
const UNITS = ["kg", "g", "L", "ml", "pcs", "box", "pack"];

type FormData = {
  name: string; sku: string; category: string; description: string;
  price: string; mrp: string; gst: string; hsn: string;
  unit: string; moq: string; stock: string;
  weight: string; shelfLife: string;
  fssai: string; veg: string;
};

type MediaFile = { id: string; name: string; size: number; url: string };

const initial: FormData = {
  name: "", sku: "", category: "", description: "",
  price: "", mrp: "", gst: "5", hsn: "",
  unit: "kg", moq: "1", stock: "",
  weight: "", shelfLife: "",
  fssai: "", veg: "veg",
};

export function ProductForm({ onClose }: { onClose: () => void }) {
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [images, setImages] = useState<MediaFile[]>([]);

  const set = <K extends keyof FormData>(k: K, v: FormData[K]) => {
    setData(d => ({ ...d, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: undefined }));
  };

  const fileToDataUrl = (file: File): Promise<string> => new Promise((resolve, reject) => {
    // Resize to max 800px on the longest edge to keep base64 payload small for localStorage.
    const img = new Image();
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      img.onload = () => {
        const MAX = 800;
        const scale = Math.min(1, MAX / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(reader.result as string);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });

  const addFiles = async (files: FileList | null) => {
    if (!files) return;
    const accepted = Array.from(files).filter(f => f.type.startsWith("image/"));
    const remaining = 5 - images.length;
    if (accepted.length === 0) {
      toast.error("Only image files are allowed");
      return;
    }
    const slice = accepted.slice(0, remaining).filter(f => {
      if (f.size > 5 * 1024 * 1024) {
        toast.error(`${f.name} exceeds 5 MB`);
        return false;
      }
      return true;
    });
    if (slice.length < accepted.length && remaining > 0) {
      toast(`Only ${remaining} more image${remaining === 1 ? "" : "s"} can be added`);
    }
    try {
      const mapped: MediaFile[] = await Promise.all(slice.map(async f => ({
        id: `${Date.now()}-${f.name}`,
        name: f.name,
        size: f.size,
        url: await fileToDataUrl(f),
      })));
      setImages(prev => [...prev, ...mapped]);
    } catch {
      toast.error("Could not read image. Try another file.");
    }
  };

  const removeImage = (id: string) => {
    setImages(prev => prev.filter(p => p.id !== id));
  };

  const moveImage = (from: number, to: number) => {
    setImages(prev => {
      if (to < 0 || to >= prev.length || from === to) return prev;
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const validate = () => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!data.name.trim()) e.name = "Product name is required";
    if (!data.sku.trim()) e.sku = "SKU is required";
    if (!data.category) e.category = "Pick a category";
    if (!data.price || +data.price <= 0) e.price = "Enter a valid price";
    if (data.mrp && +data.mrp < +data.price) e.mrp = "MRP cannot be less than selling price";
    if (!data.stock || +data.stock < 0) e.stock = "Enter stock quantity";
    if (!data.moq || +data.moq < 1) e.moq = "MOQ must be at least 1";
    if (data.hsn && !/^\d{4,8}$/.test(data.hsn)) e.hsn = "HSN must be 4–8 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (publish: boolean) => {
    if (publish && !validate()) {
      toast.error("Please fix the errors before publishing");
      return;
    }
    const stock = +(data.stock || 0);
    productStore.add({
      id: `P-${Math.floor(1000 + Math.random() * 9000)}`,
      name: data.name || "Untitled product",
      sku: data.sku || `SKU-${Date.now()}`,
      category: data.category || "Rice & Rice Prodcuts",
      price: +(data.price || 0),
      mrp: +(data.mrp || data.price || 0),
      moq: +(data.moq || 1),
      stock,
      max: Math.max(stock, +(data.stock || 0) * 2, 50),
      gst: +(data.gst || 5),
      status: publish ? "draft" : "draft",
      image: CATEGORY_EMOJI[data.category] ?? "📦",
      thumbnail: images[0]?.url,
    });
    toast.success(publish ? "Product submitted — pending approval (saved as Draft)" : "Saved as draft");
    onClose();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 sm:px-6 h-[64px] border-b border-border shrink-0">
        <div>
          <div className="font-bold text-[16px] text-foreground">Add new product</div>
          <div className="text-[12px] text-muted-foreground">5 sections · all fields with * are required</div>
        </div>
        <button onClick={onClose} className="h-9 w-9 grid place-items-center rounded-lg hover:bg-secondary"><X className="h-5 w-5" /></button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        {/* Section 1 */}
        <FormSection step={1} title="Basic Info">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Product name *" error={errors.name} className="sm:col-span-2">
              <input value={data.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Alphonso Mango — Premium" className={inputCls(!!errors.name)} />
            </Field>
            <Field label="SKU *" error={errors.sku}>
              <input value={data.sku} onChange={e => set("sku", e.target.value.toUpperCase())} placeholder="FRT-ALP-5KG" className={cn(inputCls(!!errors.sku), "font-mono")} />
            </Field>
            <Field label="Category *" error={errors.category}>
              <select value={data.category} onChange={e => set("category", e.target.value)} className={inputCls(!!errors.category)}>
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Veg / Non-veg">
              <div className="flex gap-2">
                {[["veg","Veg","success"],["nonveg","Non-veg","destructive"]].map(([v,l,c]) => (
                  <button key={v} type="button" onClick={() => set("veg", v as any)}
                    className={cn(
                      "flex-1 h-10 rounded-lg border text-[13px] font-medium transition-all",
                      data.veg === v ? `border-${c} bg-${c}/10 text-${c}` : "border-border bg-card text-muted-foreground hover:border-primary/40"
                    )}>{l}</button>
                ))}
              </div>
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <textarea value={data.description} onChange={e => set("description", e.target.value)} rows={3}
                placeholder="Briefly describe the product, origin, key features…"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40 resize-none" />
            </Field>
          </div>
        </FormSection>

        {/* Section 2 */}
        <FormSection step={2} title="Pricing & Tax">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Selling price (₹) *" error={errors.price}>
              <input type="number" value={data.price} onChange={e => set("price", e.target.value)} placeholder="890" className={inputCls(!!errors.price)} />
            </Field>
            <Field label="MRP (₹)" error={errors.mrp} hint="Crossed out on listing">
              <input type="number" value={data.mrp} onChange={e => set("mrp", e.target.value)} placeholder="1099" className={inputCls(!!errors.mrp)} />
            </Field>
            <Field label="GST rate *">
              <div className="flex gap-1.5 flex-wrap">
                {GST_SLABS.map(g => (
                  <button key={g} type="button" onClick={() => set("gst", String(g))}
                    className={cn("h-9 px-3 rounded-lg border text-[12.5px] font-semibold transition-all",
                      data.gst === String(g) ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground hover:border-primary/40"
                    )}>{g}%</button>
                ))}
              </div>
            </Field>
            <Field label="HSN code" error={errors.hsn} hint="4 to 8 digit harmonised code">
              <input value={data.hsn} onChange={e => set("hsn", e.target.value)} placeholder="0804" className={inputCls(!!errors.hsn)} />
            </Field>
          </div>
        </FormSection>

        {/* Section 3 */}
        <FormSection step={3} title="Inventory">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Field label="Unit">
              <select value={data.unit} onChange={e => set("unit", e.target.value)} className={inputCls(false)}>
                {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </Field>
            <Field label="MOQ *" error={errors.moq} hint="Minimum order qty">
              <input type="number" value={data.moq} onChange={e => set("moq", e.target.value)} placeholder="6" className={inputCls(!!errors.moq)} />
            </Field>
            <Field label="Stock on hand *" error={errors.stock}>
              <input type="number" value={data.stock} onChange={e => set("stock", e.target.value)} placeholder="120" className={inputCls(!!errors.stock)} />
            </Field>
            <Field label="Weight (g)">
              <input type="number" value={data.weight} onChange={e => set("weight", e.target.value)} placeholder="1000" className={inputCls(false)} />
            </Field>
            <Field label="Shelf life (days)" className="col-span-2 sm:col-span-1">
              <input type="number" value={data.shelfLife} onChange={e => set("shelfLife", e.target.value)} placeholder="180" className={inputCls(false)} />
            </Field>
          </div>
        </FormSection>

        {/* Section 4 */}
        <FormSection step={4} title="Media">
          <label
            htmlFor="bm-product-images"
            onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add("border-primary/60", "bg-primary-light/40"); }}
            onDragLeave={(e) => { e.currentTarget.classList.remove("border-primary/60", "bg-primary-light/40"); }}
            onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.classList.remove("border-primary/60", "bg-primary-light/40");
              addFiles(e.dataTransfer.files);
            }}
            className="block rounded-xl border-2 border-dashed border-border hover:border-primary/40 hover:bg-primary-light/30 transition-colors p-6 text-center cursor-pointer"
          >
            <input
              id="bm-product-images"
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
            />
            <div className="mx-auto h-10 w-10 rounded-full bg-primary-light text-primary grid place-items-center mb-2">
              <Upload className="h-5 w-5" />
            </div>
            <div className="text-[13.5px] font-semibold text-foreground">
              {images.length === 0 ? "Upload product images" : "Add more images"}
            </div>
            <div className="text-[11.5px] text-muted-foreground mt-0.5">JPG, PNG, WebP · up to 5 images · max 5 MB each · drag to reorder</div>
          </label>
          {images.length > 0 && (
            <>
              <div className="mt-3 grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {images.map((img, i) => {
                  const isDragging = dragIndex === i;
                  const isOver = dragOverIndex === i && dragIndex !== null && dragIndex !== i;
                  return (
                    <div
                      key={img.id}
                      draggable
                      onDragStart={(e) => { setDragIndex(i); e.dataTransfer.effectAllowed = "move"; }}
                      onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; setDragOverIndex(i); }}
                      onDragLeave={() => setDragOverIndex((d) => (d === i ? null : d))}
                      onDrop={(e) => { e.preventDefault(); if (dragIndex !== null) moveImage(dragIndex, i); setDragIndex(null); setDragOverIndex(null); }}
                      onDragEnd={() => { setDragIndex(null); setDragOverIndex(null); }}
                      className={cn(
                        "group relative rounded-lg overflow-hidden border bg-secondary aspect-square cursor-grab active:cursor-grabbing transition-all",
                        isDragging ? "opacity-40 scale-95 border-primary" : "border-border",
                        isOver && "ring-2 ring-primary ring-offset-2 ring-offset-background scale-[1.02]",
                      )}
                    >
                      <img src={img.url} alt={img.name} className="h-full w-full object-cover pointer-events-none" />

                      {/* Position badge / Cover */}
                      {i === 0 ? (
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-primary text-primary-foreground uppercase tracking-wide">Cover</span>
                      ) : (
                        <span className="absolute top-1 left-1 h-5 w-5 grid place-items-center rounded text-[10px] font-bold bg-card/95 text-foreground">{i + 1}</span>
                      )}

                      {/* Drag handle hint */}
                      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-7 grid place-items-center rounded-full bg-card/85 text-foreground opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <GripVertical className="h-3.5 w-3.5" />
                      </span>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        className="absolute top-1 right-1 h-6 w-6 grid place-items-center rounded-md bg-card/95 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label={`Remove ${img.name}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>

                      {/* Move buttons (touch-friendly) */}
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 px-1 py-1 bg-gradient-to-t from-foreground/85 to-transparent">
                        <button
                          type="button"
                          onClick={() => moveImage(i, i - 1)}
                          disabled={i === 0}
                          className="h-5 w-5 grid place-items-center rounded bg-card/90 text-foreground disabled:opacity-30 disabled:pointer-events-none hover:bg-card transition-colors"
                          aria-label="Move left"
                        >
                          <ArrowLeft className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(i, i + 1)}
                          disabled={i === images.length - 1}
                          className="h-5 w-5 grid place-items-center rounded bg-card/90 text-foreground disabled:opacity-30 disabled:pointer-events-none hover:bg-card transition-colors"
                          aria-label="Move right"
                        >
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{images.length}/5 images · drag or use arrows to reorder</span>
                <span className="hidden sm:inline">First image becomes the cover</span>
              </div>
            </>
          )}
        </FormSection>

        {/* Section 5 */}
        <FormSection step={5} title="Compliance">
          <div className="grid grid-cols-1 gap-3">
            <Field label="FSSAI License No." hint="Required for food categories">
              <input value={data.fssai} onChange={e => set("fssai", e.target.value)} placeholder="10019011000789" className={inputCls(false)} />
            </Field>
            <div className="rounded-lg bg-info-light border border-info/20 p-3 flex gap-2 text-[12.5px] text-foreground/80">
              <Info className="h-4 w-4 text-info shrink-0 mt-0.5" />
              <span>New products go through a quick review (typically 24–48 hours) before going live.</span>
            </div>
          </div>
        </FormSection>
      </div>

      <div className="flex items-center justify-between gap-2 px-4 sm:px-6 h-[72px] border-t border-border bg-card shrink-0">
        <div className="text-[11.5px] text-muted-foreground hidden sm:flex items-center gap-1">
          {Object.keys(errors).length > 0 ? (
            <><AlertCircle className="h-3.5 w-3.5 text-destructive" /> Fix errors above</>
          ) : (
            <><CheckCircle2 className="h-3.5 w-3.5 text-success" /> Auto-saved</>
          )}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <button onClick={() => submit(false)} className="h-10 px-3 sm:px-4 rounded-lg text-[13px] font-medium hover:bg-secondary border border-border">Save Draft</button>
          <button onClick={() => submit(true)} className="h-10 px-4 sm:px-5 rounded-lg bg-gradient-primary text-primary-foreground text-[13px] font-semibold shadow-glow">Publish Product</button>
        </div>
      </div>
    </div>
  );
}

const inputCls = (err: boolean) => cn(
  "w-full h-10 px-3 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 transition-all",
  err ? "border-destructive focus:ring-destructive/20" : "border-border focus:ring-primary/15 focus:border-primary/40"
);

function FormSection({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-6 w-6 rounded-md bg-primary-light text-primary grid place-items-center text-[11px] font-bold">{step}</div>
        <div className="font-semibold text-[14px] text-foreground">{title}</div>
      </div>
      {children}
    </section>
  );
}

function Field({ label, hint, error, children, className }: { label: string; hint?: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <div className="text-[12px] font-semibold text-foreground/80 mb-1.5">{label}</div>
      {children}
      {error ? (
        <div className="text-[11px] text-destructive mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{error}</div>
      ) : hint ? (
        <div className="text-[11px] text-muted-foreground mt-1">{hint}</div>
      ) : null}
    </label>
  );
}
