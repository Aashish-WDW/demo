import { useSyncExternalStore } from "react";

export type Organization = {
  id: string;
  name: string;
  trade: string;
  initials: string;
  email: string;
  city: string;
  rating: number;
  plan: "Starter" | "Growth" | "Enterprise";
};

const ORGS: Organization[] = [
  { id: "org-bm-foods",   name: "Bazar Mela Foods Pvt Ltd",   trade: "Bazar Mela Foods",   initials: "BM", email: "ops@bazarmela.in",     city: "Bengaluru, KA",   rating: 4.8, plan: "Enterprise" },
  { id: "org-bm-spices",  name: "Bazar Mela Spices LLP",      trade: "Bazar Mela Spices",  initials: "BS", email: "spices@bazarmela.in",  city: "Kochi, KL",       rating: 4.7, plan: "Growth" },
  { id: "org-bm-dairy",   name: "Bazar Mela Dairy Co.",       trade: "Bazar Mela Dairy",   initials: "BD", email: "dairy@bazarmela.in",   city: "Anand, GJ",       rating: 4.6, plan: "Starter" },
  { id: "org-bm-produce", name: "Bazar Mela Fresh Produce",   trade: "Bazar Mela Fresh",   initials: "BF", email: "produce@bazarmela.in", city: "Pune, MH",        rating: 4.9, plan: "Growth" },
];

const KEY = "bm.activeOrg.v1";

function loadActive(): string {
  try {
    const v = localStorage.getItem(KEY);
    if (v && ORGS.some(o => o.id === v)) return v;
  } catch {}
  return ORGS[0].id;
}

let activeId: string = loadActive();
const listeners = new Set<() => void>();

function snapshot() {
  return { orgs: ORGS, active: ORGS.find(o => o.id === activeId) ?? ORGS[0] };
}

let cache = snapshot();

function emit() {
  cache = snapshot();
  listeners.forEach(l => l());
}

export const orgStore = {
  get: () => cache,
  subscribe: (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; },
  switchTo: (id: string) => {
    if (!ORGS.some(o => o.id === id)) return;
    activeId = id;
    try { localStorage.setItem(KEY, id); } catch {}
    emit();
  },
};

export function useOrg() {
  return useSyncExternalStore(orgStore.subscribe, orgStore.get, orgStore.get);
}
