import { useSyncExternalStore } from "react";
import { z } from "zod";

export type LocationType = "warehouse" | "store" | "3pl";

export interface WarehouseLocation {
  id: string;
  name: string;
  type: LocationType;
  address: string;
  city: string;
  state: string;
  pincode: string;
  contactName: string;
  contactPhone: string;
  createdAt: number;
}

export const locationSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name too long"),
  type: z.enum(["warehouse", "store", "3pl"]),
  address: z.string().trim().min(5, "Enter a full address").max(200, "Address too long"),
  city: z.string().trim().min(2, "City is required").max(50, "City too long"),
  state: z.string().trim().min(2, "State is required").max(50, "State too long"),
  pincode: z.string().trim().regex(/^\d{6}$/, "Pincode must be 6 digits"),
  contactName: z.string().trim().min(2, "Contact name is required").max(60, "Name too long"),
  contactPhone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"),
});

export type LocationInput = z.infer<typeof locationSchema>;

const KEY = "bm.locations.v1";
const ACTIVE_KEY = "bm.locations.active.v1";

const seed: WarehouseLocation[] = [
  {
    id: "loc-blr-main",
    name: "Bengaluru Main Hub",
    type: "warehouse",
    address: "Plot 14, Industrial Area, Phase 2, Bommasandra",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560099",
    contactName: "Rajesh Kumar",
    contactPhone: "9845012345",
    createdAt: Date.now() - 86400000 * 120,
  },
  {
    id: "loc-mum-west",
    name: "Mumbai West DC",
    type: "warehouse",
    address: "Building 7, Bhiwandi Logistics Park",
    city: "Bhiwandi",
    state: "Maharashtra",
    pincode: "421302",
    contactName: "Anjali Mehta",
    contactPhone: "9821065432",
    createdAt: Date.now() - 86400000 * 80,
  },
  {
    id: "loc-del-3pl",
    name: "Delhi NCR (3PL)",
    type: "3pl",
    address: "Sector 90, Delhivery Hub",
    city: "Gurugram",
    state: "Haryana",
    pincode: "122505",
    contactName: "Vikram Singh",
    contactPhone: "9810076543",
    createdAt: Date.now() - 86400000 * 40,
  },
];

function load(): WarehouseLocation[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [...seed];
}

function loadActive(list: WarehouseLocation[]): string {
  try {
    const a = localStorage.getItem(ACTIVE_KEY);
    if (a && list.some((l) => l.id === a)) return a;
  } catch {}
  return list[0]?.id ?? "";
}

let state: WarehouseLocation[] = load();
let activeId: string = loadActive(state);
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    localStorage.setItem(ACTIVE_KEY, activeId);
  } catch (e) {
    console.warn("Persist locations failed", e);
  }
  listeners.forEach((l) => l());
}

export const locationStore = {
  get: () => state,
  getActiveId: () => activeId,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => { listeners.delete(l); };
  },
  add: (input: LocationInput) => {
    const id = `loc-${Date.now().toString(36)}`;
    const loc: WarehouseLocation = {
      id,
      name: input.name,
      type: input.type,
      address: input.address,
      city: input.city,
      state: input.state,
      pincode: input.pincode,
      contactName: input.contactName,
      contactPhone: input.contactPhone,
      createdAt: Date.now(),
    };
    state = [loc, ...state];
    activeId = id;
    persist();
    return loc;
  },
  setActive: (id: string) => {
    if (!state.some((l) => l.id === id)) return;
    activeId = id;
    persist();
  },
  remove: (id: string) => {
    if (state.length <= 1) return;
    state = state.filter((l) => l.id !== id);
    if (activeId === id) activeId = state[0]?.id ?? "";
    persist();
  },
};

export function useLocations() {
  const list = useSyncExternalStore(locationStore.subscribe, locationStore.get, locationStore.get);
  const active = useSyncExternalStore(locationStore.subscribe, locationStore.getActiveId, locationStore.getActiveId);
  return { locations: list, activeId: active, activeLocation: list.find((l) => l.id === active) ?? list[0] };
}

export const LOCATION_SEED_IDS = seed.map((s) => s.id);
