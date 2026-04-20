"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Package, ClipboardCheck, ShoppingCart, ImageIcon, BarChart3, UserCircle2, ChevronsLeft, Settings, Warehouse, HelpCircle, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

type Item = { to: string; label: string; icon: React.ElementType; badge?: number };
const groups: { label: string; items: Item[] }[] = [
  { label: "Overview", items: [
    { to: "/overview", label: "Overview", icon: LayoutDashboard },
    { to: "/notifications", label: "Notifications", icon: Bell, badge: 3 },
  ]},
  { label: "Store", items: [
    { to: "/products", label: "Products", icon: Package },
    { to: "/warehouse", label: "Warehouse", icon: Warehouse },
    { to: "/approvals", label: "Approvals", icon: ClipboardCheck, badge: 2 },
    { to: "/orders", label: "Orders", icon: ShoppingCart },
    { to: "/media", label: "Media Bucket", icon: ImageIcon },
    { to: "/analytics", label: "Analytics", icon: BarChart3 },
  ]},
  { label: "Account", items: [
    { to: "/profile", label: "Profile", icon: UserCircle2 },
    { to: "/settings", label: "Settings", icon: Settings },
    { to: "/help", label: "Help & Resources", icon: HelpCircle },
  ]},
];

export function SidebarNav({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav data-bm-scope="sidebar" className={cn("flex-1 overflow-y-auto overflow-x-hidden py-4 space-y-6 transition-[padding] duration-300", collapsed ? "px-2" : "px-3")}>
      {groups.map((g) => (
        <div key={g.label}>
          <div
            className={cn(
              "px-3 mb-2 text-[10.5px] uppercase tracking-[0.12em] font-semibold text-sidebar-muted overflow-hidden transition-[max-height,opacity,margin] duration-300 ease-out whitespace-nowrap",
              collapsed ? "max-h-0 opacity-0 mb-0" : "max-h-5 opacity-100"
            )}
          >
            {g.label}
          </div>
          <ul className="space-y-1">
            {g.items.map((item) => {
              const active = pathname === item.to || pathname.startsWith(item.to + "/");
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <Link
                    href={item.to}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "group relative flex items-center rounded-lg py-2.5 text-sm transition-all overflow-hidden",
                      collapsed ? "justify-center gap-0 px-0 mx-auto w-10 h-10" : "gap-3 px-3",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                    )}
                  >
                    {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-primary" />}
                    <Icon className={cn("h-[18px] w-[18px] shrink-0", active && "text-primary")} />
                    <span
                      className={cn(
                        "flex-1 truncate transition-[max-width,opacity] duration-300 ease-out",
                        collapsed ? "max-w-0 opacity-0" : "max-w-[160px] opacity-100"
                      )}
                    >
                      {item.label}
                    </span>
                    {item.badge ? (
                      <>
                        <span
                          className={cn(
                            "ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground transition-opacity duration-200",
                            collapsed ? "opacity-0 w-0 min-w-0 px-0 ml-0" : "opacity-100"
                          )}
                        >
                          {item.badge}
                        </span>
                        {collapsed && (
                          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary ring-2 ring-sidebar" />
                        )}
                      </>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function SidebarBrand({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center h-[68px] border-b border-sidebar-border shrink-0 overflow-hidden transition-all duration-300",
        collapsed ? "justify-center gap-0 px-0" : "justify-start gap-3 px-3"
      )}
    >
      <div className={cn("rounded-xl overflow-hidden shrink-0 ring-1 ring-primary/30 shadow-glow bg-primary transition-all duration-300", collapsed ? "h-10 w-10" : "h-11 w-11")}>
        <img src={logo.src} alt="Bazar Mela" className="h-full w-full object-cover" />
      </div>
      <div
        className={cn(
          "min-w-0 transition-[max-width,opacity] duration-300 ease-out overflow-hidden whitespace-nowrap",
          collapsed ? "max-w-0 opacity-0" : "max-w-[180px] opacity-100"
        )}
      >
        <div className="text-sidebar-primary-foreground font-bold text-[15px] leading-tight tracking-tight">Bazar Mela</div>
        <div className="text-sidebar-muted text-[10.5px] uppercase tracking-[0.14em] font-semibold">Vendor Portal</div>
      </div>
    </div>
  );
}

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <aside
      className={cn(
        "hidden md:flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border shrink-0 sticky top-0 h-screen overflow-hidden",
        "transition-[width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[width]",
        collapsed ? "w-[72px]" : "w-[252px]"
      )}
    >
      <SidebarBrand collapsed={collapsed} />
      <SidebarNav collapsed={collapsed} />
      <div className={cn("border-t border-sidebar-border shrink-0 transition-all duration-300", collapsed ? "p-2 flex justify-center" : "p-3")}>
        <button
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex items-center rounded-lg text-sm text-sidebar-muted hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/60 transition-colors",
            collapsed ? "h-10 w-10 justify-center" : "w-full gap-2 px-3 py-2"
          )}
        >
          <ChevronsLeft className={cn("h-4 w-4 transition-transform duration-300", collapsed && "rotate-180")} />
          <span className={cn("transition-[max-width,opacity] duration-300 overflow-hidden whitespace-nowrap", collapsed ? "max-w-0 opacity-0" : "max-w-[100px] opacity-100")}>Collapse</span>
        </button>
      </div>
    </aside>
  );
}

export function MobileSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      <div
        className={cn(
          "md:hidden fixed inset-0 bg-foreground/50 backdrop-blur-sm z-40 transition-opacity",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "md:hidden fixed top-0 left-0 bottom-0 w-[260px] bg-sidebar text-sidebar-foreground z-50 flex flex-col border-r border-sidebar-border transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarBrand />
        <SidebarNav onNavigate={onClose} />
      </aside>
    </>
  );
}
