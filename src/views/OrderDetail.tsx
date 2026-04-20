"use client";

import { Topbar } from "@/components/portal/Topbar";
import { orders, formatINR, OrderStatus, statusMeta } from "@/data/seed";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { ArrowLeft, Download, Printer, MapPin, Phone, Mail, Truck, FileText, Upload, Check, AlertTriangle } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const STEPS: OrderStatus[] = ["received", "confirmed", "packed", "dispatched", "delivered"];

const lineItems = (id: string) => [
  { sku: "FRT-ALP-5KG", name: "Alphonso Mango — Premium", qty: 6, unit: "Box", price: 1450, image: "🥭" },
  { sku: "OIL-OLV-1L", name: "Cold Pressed Olive Oil", qty: 4, unit: "Bottle", price: 890, image: "🫒" },
  { sku: "STA-BSM-25KG", name: "Basmati Rice — Aged", qty: 2, unit: "Bag", price: 2400, image: "🍚" },
  { sku: "SPC-TUR-2KG", name: "Organic Turmeric Powder", qty: 8, unit: "Pack", price: 480, image: "🟡" },
];

export default function OrderDetail() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const order = orders.find(o => o.id === id) ?? orders[0];
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [tracking, setTracking] = useState("");

  const items = lineItems(order.id);
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const gst = Math.round(subtotal * 0.05);
  const discount = 1200;
  const total = subtotal + gst - discount;

  const stepIdx = STEPS.indexOf(status);
  const cancelled = status === "cancelled";

  const advance = () => {
    const next = STEPS[stepIdx + 1];
    if (next) {
      setStatus(next);
      toast.success(`Order moved to ${statusMeta[next].label}`);
    }
  };

  return (
    <>
      <Topbar
        title={order.id}
        subtitle={`${order.buyer} · ${order.buyerType}`}
        actions={
          <>
            <button className="inline-flex items-center gap-2 h-10 px-3 rounded-lg bg-card border border-border text-[13px] font-medium hover:bg-secondary">
              <Printer className="h-4 w-4" /> Print
            </button>
            <button className="inline-flex items-center gap-2 h-10 px-3 rounded-lg bg-card border border-border text-[13px] font-medium hover:bg-secondary">
              <Download className="h-4 w-4" /> Invoice
            </button>
          </>
        }
      />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
        <button onClick={() => router.push("/orders")} className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-4 w-4" /> Back to orders
        </button>

        {/* Header card */}
        <div className="rounded-xl border border-border bg-card p-4 sm:p-5 mb-5">
          <div className="flex flex-wrap items-start gap-4 justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <h2 className="text-[20px] sm:text-[22px] font-bold text-foreground">{order.id}</h2>
                <StatusBadge status={status} />
              </div>
              <div className="text-[13px] text-muted-foreground">Placed on {order.date} · Expected delivery {order.expected}</div>
            </div>
            <div className="text-right">
              <div className="text-[12px] text-muted-foreground">Order value</div>
              <div className="text-[22px] font-bold text-foreground tabular-nums">{formatINR(total)}</div>
            </div>
          </div>

          {/* Stepper */}
          {!cancelled ? (
            <div className="mt-6 overflow-x-auto pb-1">
              <div className="flex items-center gap-1 sm:gap-2 min-w-[480px]">
                {STEPS.map((s, i) => {
                  const done = i <= stepIdx;
                  const current = i === stepIdx;
                  return (
                    <div key={s} className="flex items-center flex-1 last:flex-none">
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          "h-8 w-8 rounded-full grid place-items-center text-[12px] font-bold border-2 transition-all",
                          done ? "bg-primary border-primary text-primary-foreground" : "bg-card border-border text-muted-foreground",
                          current && "ring-4 ring-primary/20"
                        )}>
                          {done ? <Check className="h-4 w-4" /> : i + 1}
                        </div>
                        <div className={cn("text-[11px] font-semibold mt-1.5 capitalize whitespace-nowrap", done ? "text-foreground" : "text-muted-foreground")}>
                          {statusMeta[s].label}
                        </div>
                      </div>
                      {i < STEPS.length - 1 && (
                        <div className={cn("h-0.5 flex-1 mx-1 sm:mx-2 rounded-full", i < stepIdx ? "bg-primary" : "bg-border")} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-lg bg-destructive/10 border border-destructive/30 p-3 flex items-center gap-2 text-destructive text-[13px] font-medium">
              <AlertTriangle className="h-4 w-4" /> This order has been cancelled.
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left: items + actions */}
          <div className="lg:col-span-2 space-y-5">
            {/* Line items */}
            <section className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="px-4 sm:px-5 py-3.5 border-b border-border flex items-center justify-between">
                <div className="font-bold text-[14px] text-foreground">Line items · {items.length}</div>
                <div className="text-[12px] text-muted-foreground">{order.items} units total</div>
              </div>
              <ul className="divide-y divide-border">
                {items.map(it => (
                  <li key={it.sku} className="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3.5">
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary-light to-secondary grid place-items-center text-2xl shrink-0">{it.image}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13.5px] font-semibold text-foreground truncate">{it.name}</div>
                      <div className="text-[11.5px] text-muted-foreground font-mono">{it.sku}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[13px] font-semibold text-foreground tabular-nums">{it.qty} × {formatINR(it.price)}</div>
                      <div className="text-[11.5px] text-muted-foreground tabular-nums">{formatINR(it.qty * it.price)}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Actions */}
            <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <div className="font-bold text-[14px] text-foreground mb-3">Fulfilment actions</div>
              {!cancelled && stepIdx < STEPS.length - 1 && (
                <div className="flex flex-wrap items-center gap-2">
                  <button onClick={advance} className="h-10 px-4 rounded-lg bg-gradient-primary text-primary-foreground text-[13px] font-semibold shadow-glow">
                    Move to {statusMeta[STEPS[stepIdx + 1]].label}
                  </button>
                  {status === "packed" && (
                    <div className="flex items-center gap-2 flex-1 min-w-[220px]">
                      <input
                        value={tracking}
                        onChange={e => setTracking(e.target.value)}
                        placeholder="Tracking ID (e.g. BLR-DEL-29481)"
                        className="flex-1 h-10 px-3 rounded-lg border border-border bg-background text-sm"
                      />
                      <button
                        onClick={() => { if (tracking) toast.success(`Tracking ${tracking} added`); }}
                        className="h-10 px-3 rounded-lg border border-border text-[13px] font-medium hover:bg-secondary inline-flex items-center gap-1.5"
                      >
                        <Truck className="h-4 w-4" /> Add
                      </button>
                    </div>
                  )}
                  {!["delivered","cancelled"].includes(status) && (
                    <button onClick={() => { setStatus("cancelled"); toast.error("Order cancelled"); }}
                      className="h-10 px-3 rounded-lg border border-destructive/30 text-destructive text-[13px] font-medium hover:bg-destructive/10">
                      Cancel order
                    </button>
                  )}
                </div>
              )}

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button className="h-10 rounded-lg border border-border text-[13px] font-medium hover:bg-secondary inline-flex items-center justify-center gap-2"><Download className="h-4 w-4" /> Invoice</button>
                <button className="h-10 rounded-lg border border-border text-[13px] font-medium hover:bg-secondary inline-flex items-center justify-center gap-2"><FileText className="h-4 w-4" /> Challan</button>
                <button className="h-10 rounded-lg border border-border text-[13px] font-medium hover:bg-secondary inline-flex items-center justify-center gap-2"><Upload className="h-4 w-4" /> Upload POD</button>
              </div>
            </section>
          </div>

          {/* Right: summary */}
          <div className="space-y-5">
            <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <div className="font-bold text-[14px] text-foreground mb-3">Order summary</div>
              <dl className="space-y-2 text-[13px]">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-medium tabular-nums">{formatINR(subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">GST (5%)</dt><dd className="font-medium tabular-nums">{formatINR(gst)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Volume discount</dt><dd className="font-medium tabular-nums text-success">−{formatINR(discount)}</dd></div>
                <div className="border-t border-border pt-2 mt-2 flex justify-between text-[15px]"><dt className="font-bold text-foreground">Total</dt><dd className="font-bold text-foreground tabular-nums">{formatINR(total)}</dd></div>
              </dl>
            </section>

            <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <div className="font-bold text-[14px] text-foreground mb-3">Buyer & delivery</div>
              <div className="text-[13.5px] font-semibold text-foreground">{order.buyer}</div>
              <div className="text-[11.5px] text-muted-foreground mt-0.5">{order.buyerType}</div>
              <div className="mt-3 space-y-2 text-[12.5px] text-foreground/80">
                <div className="flex items-start gap-2"><MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" /><span>Plot 24, Whitefield Industrial Area, Bengaluru, Karnataka 560066</span></div>
                <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /><span>+91 80 4567 8900</span></div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" /><span>procurement@buyer.com</span></div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
