"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Ctx = { open: boolean; setOpen: (v: boolean) => void; toggle: () => void };
const PaletteContext = createContext<Ctx>({ open: false, setOpen: () => {}, toggle: () => {} });

export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(o => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <PaletteContext.Provider value={{ open, setOpen, toggle: () => setOpen(o => !o) }}>
      {children}
    </PaletteContext.Provider>
  );
}

export const useCommandPalette = () => useContext(PaletteContext);
