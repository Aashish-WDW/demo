"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import {
  ShoppingBag,
  Package,
  CheckCircle2,
  TrendingUp,
  Users,
  Star,
  AlertCircle,
  Truck,
  IndianRupee,
  Megaphone,
} from "lucide-react";
import { createElement } from "react";

type ToastKind = "success" | "info" | "warning" | "message";

interface RandomToast {
  kind: ToastKind;
  title: string;
  description: string;
  icon: typeof ShoppingBag;
}

const POOL: RandomToast[] = [
  { kind: "success", title: "New order received", description: "Order #BM-4821 from Priya S. — ₹2,499", icon: ShoppingBag },
  { kind: "success", title: "Payment settled", description: "₹18,420 credited to your bank account", icon: IndianRupee },
  { kind: "info", title: "Product approved", description: "‘Handwoven Pashmina Shawl’ is now live", icon: CheckCircle2 },
  { kind: "info", title: "Shipment dispatched", description: "Order #BM-4790 picked up by Delhivery", icon: Truck },
  { kind: "success", title: "New 5-star review", description: "“Beautiful craftsmanship — loved it!” — Aarav M.", icon: Star },
  { kind: "info", title: "Traffic spike", description: "Your store views are up 32% in the last hour", icon: TrendingUp },
  { kind: "warning", title: "Low stock alert", description: "‘Banarasi Silk Saree’ has only 3 units left", icon: AlertCircle },
  { kind: "info", title: "New follower", description: "Meera K. just followed your store", icon: Users },
  { kind: "message", title: "Bazar Mela tip", description: "Add 3+ photos to boost listing conversions by 40%", icon: Megaphone },
  { kind: "info", title: "Restock reminder", description: "‘Madhubani Painting’ sold out — restock soon", icon: Package },
  { kind: "success", title: "Buyer enquiry", description: "Rohan D. asked about bulk pricing on Kurta sets", icon: Users },
  { kind: "info", title: "Festive boost live", description: "Your products are featured in the Diwali collection", icon: Megaphone },
];

function fire(t: RandomToast) {
  const icon = createElement(t.icon, { className: "h-4 w-4" });
  const opts = { description: t.description, icon, duration: 4500 };
  switch (t.kind) {
    case "success":
      toast.success(t.title, opts);
      break;
    case "warning":
      toast.warning(t.title, opts);
      break;
    case "info":
      toast.info(t.title, opts);
      break;
    default:
      toast(t.title, opts);
  }
}

export function useRandomToasts(options?: { intervalMs?: number; firstDelayMs?: number }) {
  const intervalMs = options?.intervalMs ?? 22000;
  const firstDelayMs = options?.firstDelayMs ?? 4000;

  useEffect(() => {
    let lastIndex = -1;
    const pickAndFire = () => {
      let idx = Math.floor(Math.random() * POOL.length);
      if (idx === lastIndex) idx = (idx + 1) % POOL.length;
      lastIndex = idx;
      fire(POOL[idx]);
    };

    const firstTimer = window.setTimeout(() => {
      pickAndFire();
    }, firstDelayMs);

    const interval = window.setInterval(() => {
      // jitter — sometimes skip to feel more natural
      if (Math.random() < 0.85) pickAndFire();
    }, intervalMs);

    return () => {
      window.clearTimeout(firstTimer);
      window.clearInterval(interval);
    };
  }, [intervalMs, firstDelayMs]);
}
