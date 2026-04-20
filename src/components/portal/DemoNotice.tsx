"use client";

import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";
import logo from "@/assets/logo.png";

const KEY = "bazar-mela-demo-dismissed";

export function DemoNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!sessionStorage.getItem(KEY)) {
      const t = setTimeout(() => setOpen(true), 250);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(KEY, "1");
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={dismiss} />
      <div className="relative w-full max-w-md rounded-2xl bg-card border border-border shadow-floating overflow-hidden">
        <div className="h-24 bg-gradient-primary relative">
          <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-primary-foreground/10" />
          <div className="absolute -left-4 -bottom-10 h-28 w-28 rounded-full bg-primary-foreground/10" />
          <button onClick={dismiss} className="absolute top-3 right-3 h-8 w-8 grid place-items-center rounded-lg bg-card/20 text-primary-foreground hover:bg-card/30 transition-colors">
            <X className="h-4 w-4" />
          </button>
          <div className="absolute -bottom-8 left-6 h-16 w-16 rounded-2xl bg-card border-4 border-card overflow-hidden shadow-elevated grid place-items-center">
            <img src={logo.src} alt="Bazar Mela" className="h-full w-full object-contain p-1" />
          </div>
        </div>
        <div className="px-6 pt-12 pb-6">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary-light text-primary text-[10.5px] font-bold uppercase tracking-wider">
            <Sparkles className="h-3 w-3" /> Demo Preview
          </div>
          <h2 className="mt-3 text-[20px] font-bold text-foreground tracking-tight">Welcome to Bazar Mela</h2>
          <p className="mt-1.5 text-[13.5px] text-muted-foreground leading-relaxed">
            You're viewing a <span className="font-semibold text-foreground">demo application</span>. All data — orders, products, approvals, and analytics — is sample content for exploration. No real transactions are processed.
          </p>
          <button
            onClick={dismiss}
            className="mt-5 w-full h-11 rounded-lg bg-gradient-primary text-primary-foreground text-[14px] font-semibold shadow-glow hover:opacity-95 transition-opacity"
          >
            Explore the dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
