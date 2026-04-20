"use client";

import { Search, Bell, HelpCircle, ChevronDown, Menu, Sparkles, BookOpen, MessageCircle, LifeBuoy, Keyboard, ExternalLink, User, Settings as SettingsIcon, LogOut, Check, Building2, Command as CmdIcon } from "lucide-react";
import { notifications as seedNotifications } from "@/data/seed";
import { useOpenMobileMenu } from "./mobile-menu-context";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useCommandPalette } from "./palette-context";
import { useOrg, orgStore } from "@/store/org";

type MenuKind = null | "notifications" | "help" | "profile" | "org";

export function Topbar({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  const openMenu = useOpenMobileMenu();
  const palette = useCommandPalette();
  const { orgs, active } = useOrg();
  const [open, setOpen] = useState<MenuKind>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [items, setItems] = useState(seedNotifications);
  const unread = items.filter(n => n.unread).length;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggle = (k: Exclude<MenuKind, null>) => setOpen(o => o === k ? null : k);
  const markAllRead = () => {
    setItems(prev => prev.map(n => ({ ...n, unread: false })));
    toast.success("All notifications marked as read");
  };
  const switchOrg = (id: string) => {
    if (id === active.id) { setOpen(null); return; }
    orgStore.switchTo(id);
    const next = orgs.find(o => o.id === id);
    setOpen(null);
    if (next) toast.success(`Switched to ${next.trade}`);
  };
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header className="sticky top-0 z-20 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-3 h-[64px] md:h-[68px] px-4 md:px-6">
        <button
          onClick={openMenu}
          className="md:hidden h-10 w-10 grid place-items-center rounded-lg text-foreground hover:bg-secondary -ml-2"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1 md:flex-none">
          <div className="flex items-center gap-2">
            <h1 className="text-[17px] md:text-[20px] font-bold text-foreground leading-tight truncate">{title}</h1>
            <DemoBadge className="hidden sm:inline-flex" />
          </div>
          {subtitle && <p className="hidden sm:block text-[12.5px] text-muted-foreground truncate">{subtitle}</p>}
        </div>

        {/* Global search → opens command palette */}
        <div className="hidden lg:flex items-center ml-6 flex-1 max-w-md">
          <button
            onClick={() => palette.setOpen(true)}
            className="group w-full h-10 pl-10 pr-2 rounded-lg bg-secondary border border-transparent text-left text-[13px] text-muted-foreground hover:bg-card hover:border-border transition-all relative"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <span>Search orders, products, buyers…</span>
            <kbd className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-0.5 px-1.5 h-6 rounded bg-card border border-border text-[10.5px] font-semibold text-muted-foreground">
              <CmdIcon className="h-3 w-3" />K
            </kbd>
          </button>
        </div>

        <div ref={wrapRef} className="ml-auto flex items-center gap-1 md:gap-2">
          <DemoBadge className="sm:hidden" compact />
          <div className="hidden md:flex items-center gap-2">{actions}</div>

          {/* Search trigger on small screens */}
          <button
            onClick={() => palette.setOpen(true)}
            className="lg:hidden h-10 w-10 grid place-items-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            aria-label="Open search"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          {/* Help */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => toggle("help")}
              aria-haspopup="menu"
              aria-expanded={open === "help"}
              className={cn(
                "h-10 w-10 grid place-items-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
                open === "help" && "bg-secondary text-foreground"
              )}
              aria-label="Help"
            >
              <HelpCircle className="h-[18px] w-[18px]" />
            </button>
            {open === "help" && (
              <Dropdown align="right">
                <DropdownHeader title="Help & resources" subtitle="Get the most out of Bazar Mela" />
                <DropdownItem icon={BookOpen} label="Vendor handbook" hint="Onboarding guide & best practices" onClick={() => { setOpen(null); router.push("/help/handbook"); }} />
                <DropdownItem icon={Keyboard} label="Keyboard shortcuts" hint={`${isMac ? "⌘" : "Ctrl"} K to open search`} onClick={() => { setOpen(null); router.push("/help/shortcuts"); }} />
                <DropdownItem icon={MessageCircle} label="Contact support" hint="We reply within 2 hours" onClick={() => { setOpen(null); router.push("/help/contact"); }} />
                <DropdownItem icon={LifeBuoy} label="System status" hint="All systems operational" rightIcon={ExternalLink} onClick={() => { setOpen(null); router.push("/help/status"); }} />
                <DropdownFooter>
                  <Link href="/help" onClick={() => setOpen(null)} className="block w-full text-center text-[12.5px] font-semibold text-primary hover:underline">
                    Open Help Center →
                  </Link>
                </DropdownFooter>
              </Dropdown>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => toggle("notifications")}
              aria-haspopup="menu"
              aria-expanded={open === "notifications"}
              className={cn(
                "relative h-10 w-10 grid place-items-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
                open === "notifications" && "bg-secondary text-foreground"
              )}
              aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
            >
              <Bell className="h-[18px] w-[18px]" />
              {unread > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-primary text-primary-foreground text-[9.5px] font-bold grid place-items-center ring-2 ring-background">
                  {unread}
                </span>
              )}
            </button>
            {open === "notifications" && (
              <Dropdown align="right" wide>
                <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
                  <div>
                    <div className="font-bold text-[14px] text-foreground">Notifications</div>
                    <div className="text-[11.5px] text-muted-foreground">{unread} unread · {items.length} total</div>
                  </div>
                  <button onClick={markAllRead} className="text-[11.5px] font-semibold text-primary hover:underline">
                    Mark all read
                  </button>
                </div>
                <ul className="max-h-[360px] overflow-y-auto bm-scroll divide-y divide-border border-t border-border">
                  {items.slice(0, 6).map(n => (
                    <li key={n.id}>
                      <button
                        onClick={() => {
                          setItems(prev => prev.map(x => x.id === n.id ? { ...x, unread: false } : x));
                          setOpen(null);
                          router.push("/notifications");
                        }}
                        className={cn(
                          "w-full text-left px-4 py-3 flex gap-3 hover:bg-secondary/60 transition-colors",
                          n.unread && "bg-primary-light/30"
                        )}
                      >
                        <div className={cn(
                          "h-8 w-8 rounded-lg grid place-items-center text-[14px] shrink-0",
                          n.kind === "order" ? "bg-primary-light text-primary" :
                          n.kind === "approval" ? "bg-success-light text-success" : "bg-info-light text-info"
                        )}>
                          {n.kind === "order" ? "📦" : n.kind === "approval" ? "✅" : "ℹ️"}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start gap-2">
                            <div className="text-[13px] font-semibold text-foreground line-clamp-1 flex-1">{n.title}</div>
                            {n.unread && <span className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />}
                          </div>
                          <div className="text-[11.5px] text-muted-foreground line-clamp-2 mt-0.5">{n.body}</div>
                          <div className="text-[10.5px] text-muted-foreground mt-1">{n.time}</div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
                <DropdownFooter>
                  <Link href="/notifications" onClick={() => setOpen(null)} className="block w-full text-center text-[12.5px] font-semibold text-primary hover:underline">
                    View all notifications →
                  </Link>
                </DropdownFooter>
              </Dropdown>
            )}
          </div>

          {/* Profile */}
          <div className="relative ml-1 md:pl-3 md:border-l md:border-border h-10 flex items-center">
            <button
              onClick={() => toggle("profile")}
              aria-haspopup="menu"
              aria-expanded={open === "profile"}
              className={cn(
                "flex items-center gap-2 md:gap-3 h-10 px-1 rounded-lg hover:bg-secondary transition-colors",
                open === "profile" && "bg-secondary"
              )}
            >
              <div className="h-9 w-9 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground text-sm font-bold shadow-soft">
                {active.initials}
              </div>
              <div className="hidden lg:block min-w-0 text-left">
                <div className="text-[13px] font-semibold text-foreground leading-tight truncate">{active.trade}</div>
                <div className="text-[11px] text-muted-foreground">{active.city}</div>
              </div>
              <ChevronDown className={cn("hidden lg:block h-4 w-4 text-muted-foreground transition-transform", open === "profile" && "rotate-180")} />
            </button>
            {open === "profile" && (
              <Dropdown align="right">
                <div className="px-4 pt-4 pb-3 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground text-base font-bold shadow-soft">
                      {active.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-bold text-foreground truncate">{active.name}</div>
                      <div className="text-[11.5px] text-muted-foreground truncate">{active.email}</div>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Building2 className="h-3 w-3" /> {active.city} · ⭐ {active.rating} · <span className="font-semibold text-foreground">{active.plan}</span>
                  </div>
                </div>
                <DropdownItem icon={User} label="View profile" onClick={() => { setOpen(null); router.push("/profile"); }} />
                <DropdownItem icon={SettingsIcon} label="Settings" onClick={() => { setOpen(null); router.push("/settings"); }} />
                <DropdownItem
                  icon={Building2}
                  label="Switch organisation"
                  hint={`${orgs.length} organisations`}
                  onClick={() => setOpen("org")}
                  rightIcon={ChevronDown}
                />
                <div className="border-t border-border mt-1">
                  <DropdownItem icon={LogOut} label="Sign out" danger onClick={() => { setOpen(null); toast.error("Sign-out disabled in demo"); }} />
                </div>
              </Dropdown>
            )}

            {/* Org switcher dropdown */}
            {open === "org" && (
              <Dropdown align="right" wide>
                <DropdownHeader title="Switch organisation" subtitle="Your account belongs to multiple Bazar Mela vendors" />
                <ul className="max-h-[320px] overflow-y-auto bm-scroll py-1">
                  {orgs.map(o => {
                    const isActive = o.id === active.id;
                    return (
                      <li key={o.id}>
                        <button
                          onClick={() => switchOrg(o.id)}
                          className={cn(
                            "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                            isActive ? "bg-primary-light/60" : "hover:bg-secondary/70"
                          )}
                        >
                          <div className={cn(
                            "h-9 w-9 rounded-full grid place-items-center font-bold text-[12.5px] shrink-0",
                            isActive ? "bg-gradient-primary text-primary-foreground shadow-soft" : "bg-secondary text-foreground"
                          )}>
                            {o.initials}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-semibold text-foreground truncate">{o.trade}</div>
                            <div className="text-[11px] text-muted-foreground truncate">{o.city} · {o.plan}</div>
                          </div>
                          {isActive && <Check className="h-4 w-4 text-primary shrink-0" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <DropdownFooter>
                  <button onClick={() => { setOpen(null); toast("Adding new orgs is disabled in demo"); }} className="w-full text-center text-[12.5px] font-semibold text-primary hover:underline">
                    + Add organisation
                  </button>
                </DropdownFooter>
              </Dropdown>
            )}
          </div>
        </div>
      </div>

      {/* Mobile actions row */}
      {actions && (
        <div className="md:hidden flex items-center gap-2 px-4 pb-3 -mt-1 overflow-x-auto bm-scroll">
          {actions}
        </div>
      )}
    </header>
  );
}

function DemoBadge({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span
      title="This is a demo application — no real transactions"
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-bold uppercase tracking-wider border border-primary/30 bg-primary-light text-primary",
        compact ? "px-1.5 h-5 text-[9px]" : "px-2 h-5 text-[10px]",
        className
      )}
    >
      <Sparkles className={cn(compact ? "h-2.5 w-2.5" : "h-3 w-3")} />
      Demo
    </span>
  );
}

function Dropdown({ children, align = "right", wide = false }: { children: React.ReactNode; align?: "left" | "right"; wide?: boolean }) {
  return (
    <div
      role="menu"
      className={cn(
        "absolute top-full mt-2 z-50 rounded-xl border border-border bg-card shadow-floating overflow-hidden animate-fade-in",
        align === "right" ? "right-0" : "left-0",
        wide ? "w-[360px] max-w-[92vw]" : "w-[280px] max-w-[92vw]"
      )}
    >
      {children}
    </div>
  );
}

function DropdownHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="px-4 pt-3.5 pb-2 border-b border-border">
      <div className="font-bold text-[14px] text-foreground">{title}</div>
      {subtitle && <div className="text-[11.5px] text-muted-foreground">{subtitle}</div>}
    </div>
  );
}

function DropdownItem({
  icon: Icon, label, hint, onClick, rightIcon: RightIcon, danger,
}: {
  icon: any; label: string; hint?: string; onClick?: () => void; rightIcon?: any; danger?: boolean;
}) {
  return (
    <button
      role="menuitem"
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-secondary/70 transition-colors",
        danger ? "text-destructive" : "text-foreground"
      )}
    >
      <Icon className={cn("h-4 w-4 shrink-0", danger ? "text-destructive" : "text-muted-foreground")} />
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-medium leading-tight">{label}</div>
        {hint && <div className="text-[11px] text-muted-foreground mt-0.5">{hint}</div>}
      </div>
      {RightIcon && <RightIcon className="h-3.5 w-3.5 text-muted-foreground" />}
    </button>
  );
}

function DropdownFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-4 py-2.5 border-t border-border bg-secondary/30">
      {children}
    </div>
  );
}
