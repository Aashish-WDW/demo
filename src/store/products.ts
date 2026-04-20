import { useSyncExternalStore } from "react";
import { products as seed, type ProductStatus } from "@/data/seed";
import { LOCATION_SEED_IDS } from "@/store/locations";

export type Product = (typeof seed)[number] & {
  thumbnail?: string;
  /** Per-location stock counts. Falls back to legacy `stock` when a location has no entry. */
  stockByLocation?: Record<string, number>;
};

const KEY = "bm.products.v7";

/** Distribute the seed total stock across the seed locations, weighted toward the first. */
function seedWithLocations(): Product[] {
  const ids = LOCATION_SEED_IDS;
  return seed.map((p) => {
    const total = p.stock;
    const stockByLocation: Record<string, number> = {};
    if (ids.length === 0) return { ...p };
    if (ids.length === 1) {
      stockByLocation[ids[0]] = total;
    } else {
      // 60% main, 25% second, 15% third (clamped to actual count)
      const weights = [0.6, 0.25, 0.15].slice(0, ids.length);
      const sum = weights.reduce((a, b) => a + b, 0);
      let allocated = 0;
      ids.forEach((id, i) => {
        const w = weights[i] / sum;
        const v = i === ids.length - 1 ? total - allocated : Math.round(total * w);
        stockByLocation[id] = Math.max(0, v);
        allocated += stockByLocation[id];
      });
    }
    return { ...p, stockByLocation };
  });
}

function load(): Product[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return seedWithLocations();
}

let state: Product[] = load();
const listeners = new Set<() => void>();

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {
    console.warn("Persist failed (likely quota)", e);
  }
  listeners.forEach((l) => l());
}

export function getStockAt(p: Product, locationId: string | undefined | null): number {
  if (!locationId) return p.stock;
  const map = p.stockByLocation;
  if (map && Object.prototype.hasOwnProperty.call(map, locationId)) return map[locationId] ?? 0;
  return 0;
}

export const productStore = {
  get: () => state,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => { listeners.delete(l); };
  },
  add: (p: Product) => {
    // Ensure new products always have a stockByLocation map so they show up at the active location.
    const next: Product = { ...p, stockByLocation: p.stockByLocation ?? {} };
    state = [next, ...state];
    persist();
  },
  updateStatus: (ids: string[], status: ProductStatus) => {
    state = state.map((p) => ids.includes(p.id) ? { ...p, status } : p);
    persist();
  },
  setStockAtLocation: (productId: string, locationId: string, value: number) => {
    const safe = Math.max(0, Math.floor(value || 0));
    state = state.map((p) => {
      if (p.id !== productId) return p;
      const map = { ...(p.stockByLocation ?? {}), [locationId]: safe };
      const total = Object.values(map).reduce((a, b) => a + b, 0);
      return { ...p, stockByLocation: map, stock: total };
    });
    persist();
  },
  /** Initialise a freshly-added location with 0 stock for every product (keeps UX consistent). */
  initLocation: (locationId: string) => {
    state = state.map((p) => {
      const map = { ...(p.stockByLocation ?? {}) };
      if (!(locationId in map)) map[locationId] = 0;
      return { ...p, stockByLocation: map };
    });
    persist();
  },
  reset: () => { state = seedWithLocations(); persist(); },
};

export function useProducts() {
  return useSyncExternalStore(productStore.subscribe, productStore.get, productStore.get);
}
