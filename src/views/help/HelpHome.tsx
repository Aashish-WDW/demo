"use client";

import { Topbar } from "@/components/portal/Topbar";

import Link from "next/link";
import { BookOpen, MessageCircle, LifeBuoy, Keyboard, ArrowRight, Mail, Phone, Sparkles, Search } from "lucide-react";

const TILES = [
  { to: "/help/handbook",  icon: BookOpen,     title: "Vendor handbook",      desc: "Step-by-step onboarding, catalogue best practices and policy guides.", color: "bg-primary-light text-primary" },
  { to: "/help/shortcuts", icon: Keyboard,     title: "Keyboard shortcuts",   desc: "Navigate Bazar Mela faster with productivity shortcuts.",            color: "bg-info-light text-info" },
  { to: "/help/contact",   icon: MessageCircle, title: "Contact support",     desc: "Reach our team by chat, email or phone — average reply 2 hours.",    color: "bg-success-light text-success" },
  { to: "/help/status",    icon: LifeBuoy,     title: "System status",        desc: "Live uptime for orders, payments, search and storefront APIs.",      color: "bg-warning-light text-warning" },
];

const FAQS = [
  { q: "How long does product approval take?",   a: "Typically 24–48 hours. Compliance-heavy categories may take up to 72 hours." },
  { q: "When are payouts settled?",              a: "T+2 working days after the buyer confirms delivery. Faster payouts available on Growth and Enterprise plans." },
  { q: "Can I edit a published product price?",  a: "Yes — price changes go through a quick review (usually under 30 minutes) before going live." },
  { q: "How do I add team members?",             a: "Go to Profile → Team and invite by email. Roles: Owner, Catalogue Manager, Operations, Finance and Viewer." },
];

export default function HelpHome() {
  return (
    <>
      <Topbar title="Help & Resources" subtitle="Everything you need to succeed on Bazar Mela" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6 space-y-6">
        {/* Hero search */}
        <div className="rounded-2xl bg-gradient-primary p-6 sm:p-8 text-primary-foreground shadow-glow relative overflow-hidden">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary-foreground/10" />
          <div className="absolute -left-6 -bottom-12 h-32 w-32 rounded-full bg-primary-foreground/10" />
          <div className="relative max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary-foreground/20 text-[11px] font-bold uppercase tracking-wider"><Sparkles className="h-3 w-3" /> Help Center</div>
            <h2 className="mt-3 text-[22px] sm:text-[26px] font-bold tracking-tight">How can we help you today?</h2>
            <p className="mt-1.5 text-[13px] sm:text-[14px] text-primary-foreground/85">Search guides, FAQs, and contact our support team in seconds.</p>
            <div className="mt-4 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60" />
              <input placeholder="Search e.g. payouts, GST, MOQ…" className="w-full h-11 pl-10 pr-4 rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary-foreground/40 placeholder:text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TILES.map(t => {
            const Icon = t.icon;
            return (
              <Link key={t.to} href={t.to} className="group rounded-xl border border-border bg-card p-5 hover:shadow-elevated hover:-translate-y-0.5 transition-all flex gap-4">
                <div className={`h-11 w-11 rounded-xl grid place-items-center shrink-0 ${t.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-[14.5px] text-foreground">{t.title}</div>
                  <div className="text-[12.5px] text-muted-foreground mt-0.5">{t.desc}</div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground self-center transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            );
          })}
        </div>

        {/* FAQs */}
        <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
          <div className="font-bold text-[15px] text-foreground mb-3">Frequently asked questions</div>
          <ul className="divide-y divide-border">
            {FAQS.map(f => (
              <li key={f.q} className="py-3.5">
                <div className="font-semibold text-[13.5px] text-foreground">{f.q}</div>
                <div className="text-[12.5px] text-muted-foreground mt-1 leading-relaxed">{f.a}</div>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact strip */}
        <section className="rounded-xl border border-border bg-card p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a href="mailto:support@bazarmela.in" className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/60 transition-colors">
            <div className="h-10 w-10 rounded-lg bg-primary-light text-primary grid place-items-center"><Mail className="h-4 w-4" /></div>
            <div>
              <div className="text-[13px] font-semibold text-foreground">support@bazarmela.in</div>
              <div className="text-[11.5px] text-muted-foreground">Email · replies in 2 hours</div>
            </div>
          </a>
          <a href="tel:+918045678900" className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/60 transition-colors">
            <div className="h-10 w-10 rounded-lg bg-success-light text-success grid place-items-center"><Phone className="h-4 w-4" /></div>
            <div>
              <div className="text-[13px] font-semibold text-foreground">+91 80 4567 8900</div>
              <div className="text-[11.5px] text-muted-foreground">Mon–Sat, 9am–9pm IST</div>
            </div>
          </a>
        </section>
      </div>
    </>
  );
}
