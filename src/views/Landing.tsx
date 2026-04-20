"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Package, ShoppingCart, BarChart3, Warehouse, ShieldCheck, Bell, Zap, Globe2, CheckCircle2, Star, Users, TrendingUp, Truck, Headphones, Network, MapPin, Building2, Handshake, Menu } from "lucide-react";
import logo from "@/assets/logo.png";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const EARLY_ACCESS_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeBazarMelaEarlyAccess/viewform";

const features = [
  { icon: Package, title: "Catalogue management", desc: "Bulk-import, edit and publish products with rich media in seconds." },
  { icon: Warehouse, title: "Live warehouse", desc: "Real-time stock levels, low-stock alerts, restock workflows." },
  { icon: ShoppingCart, title: "Orders pipeline", desc: "Receive, confirm, pack and dispatch — all from one screen." },
  { icon: ShieldCheck, title: "Approvals built-in", desc: "Compliance-ready listing approvals with full audit trail." },
  { icon: BarChart3, title: "Sales analytics", desc: "Revenue, AOV, fulfilment & buyer insights at a glance." },
  { icon: Bell, title: "Smart notifications", desc: "Never miss an order, payment or quality flag." },
];

const benefits = [
  { icon: TrendingUp, title: "Grow without ad spend", desc: "Get discovered by verified retailers, hospitality groups and QSR chains actively sourcing from your category." },
  { icon: Handshake, title: "Direct buyer relationships", desc: "Talk to procurement teams directly. No middlemen, no hidden margin cuts — keep more of every rupee you earn." },
  { icon: Truck, title: "Logistics taken care of", desc: "Integrated pickup, packaging guidance and last-mile partners across India. You focus on the product." },
  { icon: ShieldCheck, title: "Verified buyers only", desc: "Every buyer is KYC-verified with credit history. No flaky orders, no payment delays." },
  { icon: Headphones, title: "Dedicated vendor success", desc: "A real human onboarding partner who helps you list, photograph and price your catalogue right." },
  { icon: BarChart3, title: "Insights that matter", desc: "See which products move, which buyers reorder, and what to stock next — based on real demand." },
];

const stats = [
  { value: "10,000+", label: "Vendors onboarded", icon: Users },
  { value: "₹250 Cr", label: "GMV processed", icon: TrendingUp },
  { value: "4.8★", label: "Vendor rating", icon: Star },
  { value: "120+", label: "Cities served", icon: Globe2 },
];

const networkSegments = [
  { icon: Building2, title: "Modern Retail", desc: "Reliance Smart, DMart, Spencer's, Star Bazaar and 400+ regional chains." },
  { icon: Headphones, title: "Hospitality", desc: "ITC, Taj, Marriott, Oberoi and 1,200+ standalone hotels & resorts." },
  { icon: ShoppingCart, title: "QSR & Cloud Kitchens", desc: "Domino's, McDonald's, Rebel Foods and 800+ rapidly scaling brands." },
  { icon: Globe2, title: "Exporters & Distributors", desc: "Connect with 300+ export houses and regional distributors across SAARC & GCC." },
];

const testimonials = [
  { quote: "Bazar Mela cut our order processing time by 60%. The dashboard is a joy to use.", name: "Anita Desai", role: "Founder, Spice Route Foods", initials: "AD" },
  { quote: "The warehouse module alone saved us from three stock-outs last month.", name: "Rohan Mehta", role: "Ops Lead, Mehta Textiles", initials: "RM" },
  { quote: "Finally a vendor portal that doesn't feel like enterprise software from 2008.", name: "Priya Iyer", role: "CEO, Aroma Naturals", initials: "PI" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl overflow-hidden ring-1 ring-primary/30 shadow-glow bg-card p-1">
              <img src={logo.src} alt="Bazar Mela" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-bold text-[18px] leading-tight tracking-tight">Bazar Mela</div>
              <div className="text-[10.5px] uppercase tracking-[0.16em] font-semibold text-muted-foreground">Vendor Portal</div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-[13.5px] font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#benefits" className="hover:text-foreground transition-colors">Benefits</a>
            <a href="#network" className="hover:text-foreground transition-colors">Network</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/overview" className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-semibold text-foreground hover:bg-secondary transition-colors">
              View Dashboard <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={EARLY_ACCESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-semibold text-primary-foreground bg-gradient-primary shadow-glow hover:opacity-95 transition-opacity"
            >
              Early Access
            </a>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <button className="h-10 w-10 grid place-items-center rounded-lg text-foreground hover:bg-secondary transition-colors" aria-label="Open menu">
                    <Menu className="h-5 w-5" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="flex flex-col gap-8 pt-12">
                  <SheetHeader className="text-left">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl overflow-hidden ring-1 ring-primary/30 bg-card p-1">
                        <img src={logo.src} alt="Bazar Mela" className="h-full w-full object-contain" />
                      </div>
                      <div>
                        <SheetTitle className="text-left">Bazar Mela</SheetTitle>
                        <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">Vendor Portal</div>
                      </div>
                    </div>
                  </SheetHeader>
                  
                  <nav className="flex flex-col gap-4 text-base font-medium">
                    <a href="#features" className="px-1 py-2 text-muted-foreground hover:text-foreground transition-colors border-b border-border/40">Features</a>
                    <a href="#benefits" className="px-1 py-2 text-muted-foreground hover:text-foreground transition-colors border-b border-border/40">Benefits</a>
                    <a href="#network" className="px-1 py-2 text-muted-foreground hover:text-foreground transition-colors border-b border-border/40">Network</a>
                    <a href="#testimonials" className="px-1 py-2 text-muted-foreground hover:text-foreground transition-colors border-b border-border/40">Testimonials</a>
                  </nav>

                  <div className="mt-auto space-y-3">
                    <Link href="/overview" className="flex items-center justify-center gap-2 h-11 w-full rounded-xl text-[14px] font-semibold text-foreground bg-secondary hover:bg-border transition-colors">
                      View Dashboard <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={EARLY_ACCESS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 h-11 w-full rounded-xl text-[14px] font-bold text-primary-foreground bg-gradient-primary shadow-glow"
                    >
                      Apply for Early Access
                    </a>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-light/40 via-background to-background pointer-events-none" />
        <div className="absolute top-20 -right-20 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute top-40 -left-16 h-[320px] w-[320px] rounded-full bg-primary-glow/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-20 sm:pb-28">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary-light px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3 w-3" /> India's vendor-first marketplace
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Sell to India's biggest <span className="bg-gradient-primary bg-clip-text text-transparent">buyers</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Bazar Mela connects small and mid-size vendors directly to retail chains, hotels, restaurants and exporters — with the tools to run your entire store from one beautifully fast dashboard.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/overview"
                className="group inline-flex items-center gap-2 h-12 px-6 rounded-xl text-[14px] font-semibold text-primary-foreground bg-gradient-primary shadow-glow hover:shadow-floating transition-all hover:-translate-y-0.5"
              >
                View Dashboard
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={EARLY_ACCESS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-xl text-[14px] font-semibold text-foreground bg-card border border-border hover:border-primary/40 hover:bg-secondary transition-all"
              >
                Early Access — Fill the form
              </a>
            </div>
            <div className="mt-6 flex items-center justify-center gap-1.5 text-[12px] text-muted-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" /> Verified buyers · Pan-India network · Vendor-first since day one
            </div>
          </div>

          {/* Hero preview */}
          <div className="mt-16 max-w-5xl mx-auto animate-fade-in" style={{ animationDelay: "120ms", animationFillMode: "backwards" }}>
            <div className="relative rounded-2xl border border-border bg-card shadow-floating overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-secondary/40">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
                <span className="ml-3 text-[11px] text-muted-foreground font-mono">app.bazarmela.in/dashboard</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-5 bg-gradient-subtle">
                {[
                  { l: "Revenue", v: "₹18.4L", d: "+12.4%", c: "text-success" },
                  { l: "Orders", v: "318", d: "+8.1%", c: "text-success" },
                  { l: "AOV", v: "₹5,803", d: "+4.0%", c: "text-success" },
                  { l: "Fulfilment", v: "96.2%", d: "-1.1%", c: "text-destructive" },
                ].map(s => (
                  <div key={s.l} className="rounded-xl bg-card border border-border p-3.5">
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">{s.l}</div>
                    <div className="mt-1 text-xl font-bold">{s.v}</div>
                    <div className={`text-[11px] font-semibold ${s.c}`}>{s.d}</div>
                  </div>
                ))}
              </div>
              <div className="px-5 pb-5 grid sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 rounded-xl border border-border bg-card p-4 h-44 grid place-items-center text-muted-foreground text-xs">
                  <div className="w-full h-full rounded-lg bg-gradient-to-tr from-primary/10 via-primary-glow/5 to-transparent flex items-end gap-1 p-3">
                    {[40, 65, 50, 80, 60, 90, 75, 95, 85].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t bg-gradient-primary opacity-80" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-card p-4 space-y-2">
                  {["📦 Order #BM-1042 received", "✅ Listing approved", "⚠️ Stock low: Kashmiri Saffron"].map(t => (
                    <div key={t} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/60 text-[12px] font-medium">{t}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-y border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="text-center animate-fade-in" style={{ animationDelay: `${i * 80}ms`, animationFillMode: "backwards" }}>
                <Icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-bold">{s.value}</div>
                <div className="text-[12px] text-muted-foreground mt-1">{s.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Benefits for vendors */}
      <section id="benefits" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11.5px] font-bold uppercase tracking-wider text-primary">Built for vendors</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Why vendors choose Bazar Mela</h2>
          <p className="mt-3 text-muted-foreground">We don't just give you a dashboard — we give you a growth engine.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="group rounded-2xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-elevated transition-all hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${i * 70}ms`, animationFillMode: "backwards" }}
              >
                <div className="h-11 w-11 rounded-xl bg-primary-light text-primary grid place-items-center group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-bold text-[15px]">{b.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Network */}
      <section id="network" className="bg-secondary/40 border-y border-border py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-primary">The network effect</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">One listing. <br/>Thousands of buyers.</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                When you list on Bazar Mela, your products become visible to every verified buyer in our network — across modern retail, hospitality, QSR, exporters and regional distributors. No separate accounts. No duplicated work.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="rounded-xl bg-card border border-border p-4 text-center">
                  <Network className="h-5 w-5 text-primary mx-auto mb-1.5" />
                  <div className="text-2xl font-bold">2,700+</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">Verified buyers</div>
                </div>
                <div className="rounded-xl bg-card border border-border p-4 text-center">
                  <MapPin className="h-5 w-5 text-primary mx-auto mb-1.5" />
                  <div className="text-2xl font-bold">120+</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">Cities</div>
                </div>
                <div className="rounded-xl bg-card border border-border p-4 text-center">
                  <Globe2 className="h-5 w-5 text-primary mx-auto mb-1.5" />
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">Export markets</div>
                </div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {networkSegments.map((n, i) => {
                const Icon = n.icon;
                return (
                  <div
                    key={n.title}
                    className="rounded-2xl bg-card border border-border p-5 hover:border-primary/40 transition-colors animate-fade-in"
                    style={{ animationDelay: `${i * 80}ms`, animationFillMode: "backwards" }}
                  >
                    <div className="h-10 w-10 rounded-lg bg-primary-light text-primary grid place-items-center mb-3">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="font-bold text-[14px]">{n.title}</h3>
                    <p className="mt-1 text-[12.5px] text-muted-foreground leading-relaxed">{n.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11.5px] font-bold uppercase tracking-wider text-primary">Everything you need</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">One portal. Every workflow.</h2>
          <p className="mt-3 text-muted-foreground">From the first listing to the thousandth dispatch, Bazar Mela handles it.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group rounded-2xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-elevated transition-all hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${i * 70}ms`, animationFillMode: "backwards" }}
              >
                <div className="h-11 w-11 rounded-xl bg-primary-light text-primary grid place-items-center group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-bold text-[15px]">{f.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-secondary/40 border-y border-border py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-primary">Loved by vendors</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Don't take our word for it</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={t.name} className="rounded-2xl bg-card border border-border p-6 animate-fade-in" style={{ animationDelay: `${i * 100}ms`, animationFillMode: "backwards" }}>
                <div className="flex gap-0.5 text-warning">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <p className="mt-3 text-[14px] text-foreground leading-relaxed">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center font-bold text-[13px]">{t.initials}</div>
                  <div>
                    <div className="text-[13px] font-semibold">{t.name}</div>
                    <div className="text-[11.5px] text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-10 sm:p-16 text-center text-primary-foreground shadow-glow">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)", backgroundSize: "40px 40px, 60px 60px" }} />
          <div className="relative">
            <Zap className="h-10 w-10 mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Ready to reach more buyers?</h2>
            <p className="mt-3 text-primary-foreground/90 max-w-xl mx-auto">Join thousands of vendors growing their business through India's most trusted B2B network.</p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={EARLY_ACCESS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl text-[14px] font-bold text-primary bg-card hover:bg-background transition-colors shadow-floating"
              >
                Early Access — Fill the form <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/overview"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl text-[14px] font-semibold text-primary-foreground border border-primary-foreground/40 hover:bg-primary-foreground/10 transition-colors"
              >
                View Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl overflow-hidden ring-1 ring-primary/30 bg-card p-1">
              <img src={logo.src} alt="Bazar Mela" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="text-[15px] font-bold leading-tight">Bazar Mela</div>
              <div className="text-[11px] text-muted-foreground">© 2026 · India's vendor-first marketplace</div>
            </div>
          </div>
          <div className="text-[12px] text-muted-foreground">Made with ❤️ in Bengaluru</div>
        </div>
      </footer>
    </div>
  );
}
