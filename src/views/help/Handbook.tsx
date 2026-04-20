"use client";

import { Topbar } from "@/components/portal/Topbar";

import Link from "next/link";
import { ChevronLeft, BookOpen } from "lucide-react";

const SECTIONS = [
  {
    title: "1. Onboarding",
    body: "Complete your KYC by uploading GST, PAN, and bank documents. Most vendors are verified within 24 hours and can start listing immediately after.",
  },
  {
    title: "2. Building your catalogue",
    body: "Use clear product names (brand + variant + size), correct HSN codes and accurate MOQ. High-quality images (at least 800×800) significantly improve buyer conversion.",
  },
  {
    title: "3. Pricing & GST",
    body: "Always enter prices exclusive of GST and pick the correct GST slab. MRP must be greater than or equal to your selling price. Use Bazar Mela's tiered pricing for bulk discounts.",
  },
  {
    title: "4. Order fulfilment",
    body: "Confirm new orders within 4 working hours. Pack within 24 hours. Use Bazar Mela's tracking integration to keep buyers informed at every step.",
  },
  {
    title: "5. Payouts",
    body: "Payouts are settled T+2 working days after delivery confirmation. Enterprise vendors can request weekly auto-settlement.",
  },
  {
    title: "6. Returns & disputes",
    body: "Buyers can raise a dispute within 48 hours of delivery. Most disputes are resolved within 3 working days via the Approvals workflow.",
  },
  {
    title: "7. Compliance",
    body: "Keep FSSAI, GST and bank documents up to date. Bazar Mela auto-flags expiring documents 30 days in advance.",
  },
];

export default function Handbook() {
  return (
    <>
      <Topbar title="Vendor handbook" subtitle="The complete guide to selling on Bazar Mela" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 max-w-3xl">
        <Link href="/help" className="inline-flex items-center gap-1 text-[12.5px] font-medium text-muted-foreground hover:text-foreground mb-4">
          <ChevronLeft className="h-3.5 w-3.5" /> Back to Help
        </Link>
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-soft">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-11 w-11 rounded-xl bg-primary-light text-primary grid place-items-center"><BookOpen className="h-5 w-5" /></div>
            <div>
              <div className="font-bold text-[18px] text-foreground">Bazar Mela Vendor Handbook</div>
              <div className="text-[12.5px] text-muted-foreground">Last updated: April 2026 · v1.4</div>
            </div>
          </div>
          <ol className="space-y-5">
            {SECTIONS.map(s => (
              <li key={s.title}>
                <div className="font-semibold text-[14px] text-foreground">{s.title}</div>
                <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
