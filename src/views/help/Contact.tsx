"use client";

import { Topbar } from "@/components/portal/Topbar";

import Link from "next/link";
import { ChevronLeft, MessageCircle, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [topic, setTopic] = useState("Order issue");
  const [message, setMessage] = useState("");

  return (
    <>
      <Topbar title="Contact support" subtitle="We typically reply within 2 hours" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 max-w-4xl">
        <Link href="/help" className="inline-flex items-center gap-1 text-[12.5px] font-medium text-muted-foreground hover:text-foreground mb-4">
          <ChevronLeft className="h-3.5 w-3.5" /> Back to Help
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-5">
          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("Message sent — our team will reply by email"); setMessage(""); }}
            className="rounded-2xl border border-border bg-card p-6 shadow-soft space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-success-light text-success grid place-items-center"><MessageCircle className="h-5 w-5" /></div>
              <div>
                <div className="font-bold text-[16px] text-foreground">Send us a message</div>
                <div className="text-[12.5px] text-muted-foreground">A real human will respond.</div>
              </div>
            </div>
            <label className="block">
              <div className="text-[12px] font-semibold text-foreground/80 mb-1.5">Topic</div>
              <select value={topic} onChange={(e) => setTopic(e.target.value)} className={inputCls}>
                <option>Order issue</option>
                <option>Payment / payout</option>
                <option>KYC / compliance</option>
                <option>Product listing</option>
                <option>Account & access</option>
                <option>Other</option>
              </select>
            </label>
            <label className="block">
              <div className="text-[12px] font-semibold text-foreground/80 mb-1.5">Subject</div>
              <input placeholder="Brief summary" className={inputCls} />
            </label>
            <label className="block">
              <div className="text-[12px] font-semibold text-foreground/80 mb-1.5">Message</div>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} placeholder="Describe your issue in detail. Include order or product IDs if relevant." className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40 resize-none bm-scroll" />
            </label>
            <div className="flex justify-end">
              <button type="submit" className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow">
                <Send className="h-4 w-4" /> Send message
              </button>
            </div>
          </form>

          <aside className="space-y-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Other channels</div>
              <a href="mailto:support@bazarmela.in" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/60 transition-colors">
                <div className="h-9 w-9 rounded-lg bg-primary-light text-primary grid place-items-center"><Mail className="h-4 w-4" /></div>
                <div>
                  <div className="text-[12.5px] font-semibold text-foreground">support@bazarmela.in</div>
                  <div className="text-[11px] text-muted-foreground">Replies in 2 hours</div>
                </div>
              </a>
              <a href="tel:+918045678900" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/60 transition-colors">
                <div className="h-9 w-9 rounded-lg bg-success-light text-success grid place-items-center"><Phone className="h-4 w-4" /></div>
                <div>
                  <div className="text-[12.5px] font-semibold text-foreground">+91 80 4567 8900</div>
                  <div className="text-[11px] text-muted-foreground">Mon–Sat, 9am–9pm</div>
                </div>
              </a>
            </div>
            <div className="rounded-xl border border-primary/20 bg-primary-light/40 p-4 text-[12.5px] text-foreground/85 leading-relaxed">
              <div className="font-bold text-[13px] text-foreground mb-1">Enterprise support</div>
              On Enterprise plans you get a dedicated account manager and 30-minute SLA.
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

const inputCls = "w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40";
