"use client";

import { useState } from "react";
import { Sidebar, MobileSidebar } from "./Sidebar";
import { DemoNotice } from "./DemoNotice";
import { MobileMenuContext } from "./mobile-menu-context";
import { usePersistentState } from "@/hooks/use-persistent-state";
import { CommandPalette } from "./CommandPalette";
import { useCommandPalette } from "./palette-context";
import { useRandomToasts } from "@/hooks/use-random-toasts";

export function PortalLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = usePersistentState("bm.sidebar.collapsed", false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const palette = useCommandPalette();
  useRandomToasts({ intervalMs: 15000, firstDelayMs: 5000 });

  return (
    <MobileMenuContext.Provider value={() => setMobileOpen(true)}>
      <div className="flex min-h-screen w-full bg-gradient-subtle items-start">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
        <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
        <main className="flex-1 min-w-0 flex flex-col w-full animate-fade-in">{children}</main>
        <DemoNotice />
        <CommandPalette open={palette.open} onClose={() => palette.setOpen(false)} />
      </div>
    </MobileMenuContext.Provider>
  );
}
