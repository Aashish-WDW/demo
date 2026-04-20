"use client";

import { Topbar } from "@/components/portal/Topbar";
import { vendor, teamMembers } from "@/data/seed";
import { Building2, ShieldCheck, Banknote, Users, CheckCircle2, Clock, Lock, Upload, Plus, Trash2, AlertCircle, MapPin, Warehouse, Store, Truck, Star } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLocations, locationStore, type LocationType } from "@/store/locations";
import Link from "next/link";
import { AddLocationModal } from "@/components/portal/AddLocationModal";

const TABS = [
  { key: "business",  label: "Business Info",     icon: Building2 },
  { key: "locations", label: "Locations",         icon: MapPin },
  { key: "kyc",       label: "Compliance / KYC",  icon: ShieldCheck, dirty: true },
  { key: "bank",      label: "Bank Details",      icon: Banknote },
  { key: "team",      label: "Team",              icon: Users },
] as const;
type TabKey = typeof TABS[number]["key"];

const LOC_TYPE_META: Record<LocationType, { label: string; Icon: typeof Warehouse; cls: string }> = {
  warehouse: { label: "Warehouse", Icon: Warehouse, cls: "bg-primary-light text-primary border-primary/20" },
  store:     { label: "Store",     Icon: Store,     cls: "bg-indigo-light text-indigo border-indigo/20" },
  "3pl":     { label: "3PL",       Icon: Truck,     cls: "bg-warning-light text-warning border-warning/20" },
};

const Field = ({ label, value, type = "text", placeholder, hint }: any) => (
  <label className="block">
    <div className="text-[12px] font-semibold text-foreground/80 mb-1.5">{label}</div>
    <input type={type} defaultValue={value} placeholder={placeholder} className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40" />
    {hint && <div className="text-[11px] text-muted-foreground mt-1">{hint}</div>}
  </label>
);

const Section = ({ title, desc, children }: any) => (
  <div className="rounded-xl border border-border bg-card p-6">
    <div className="mb-4">
      <div className="font-bold text-[15px] text-foreground">{title}</div>
      {desc && <div className="text-[12.5px] text-muted-foreground">{desc}</div>}
    </div>
    {children}
  </div>
);

const StatusChip = ({ kind, label }: { kind: "verified" | "pending" | "rejected"; label: string }) => (
  <span className={cn(
    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border",
    kind === "verified" && "bg-success-light text-success border-success/20",
    kind === "pending" && "bg-warning-light text-warning border-warning/20",
    kind === "rejected" && "bg-destructive/10 text-destructive border-destructive/20",
  )}>
    {kind === "verified" ? <CheckCircle2 className="h-3 w-3" /> : kind === "pending" ? <Clock className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
    {label}
  </span>
);

export default function Profile() {
  const [tab, setTab] = useState<TabKey>("business");
  const [addLocOpen, setAddLocOpen] = useState(false);
  const { locations, activeId } = useLocations();

  return (
    <>
      <Topbar title="Profile" subtitle="Manage business info, compliance, banking and team" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
        {/* Profile header */}
        <div className="rounded-xl bg-gradient-card border border-border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 mb-5 sm:mb-6 shadow-soft">
          <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-gradient-primary grid place-items-center text-primary-foreground text-lg sm:text-xl font-bold shadow-glow shrink-0">
            {vendor.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-[17px] sm:text-[20px] text-foreground">{vendor.name}</div>
            <div className="text-[12.5px] sm:text-[13px] text-muted-foreground truncate">{vendor.email} · {vendor.city}</div>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <StatusChip kind="verified" label="KYC Verified" />
              <span className="text-[11.5px] sm:text-[12px] text-muted-foreground">★ {vendor.rating} · 318 orders fulfilled</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-6 -mx-4 sm:mx-0">
          <div className="flex px-4 sm:px-0 overflow-x-auto overflow-y-hidden bm-scroll scrollbar-none [&::-webkit-scrollbar]:hidden">
            {TABS.map(t => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button key={t.key} onClick={() => setTab(t.key)} className={cn(
                  "relative inline-flex items-center gap-2 px-4 py-3 text-[13.5px] font-medium whitespace-nowrap transition-colors shrink-0",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}>
                  <Icon className="h-4 w-4" />
                  {t.label}
                  {(t as any).dirty && <span className="h-1.5 w-1.5 rounded-full bg-warning" title="Unsaved changes" />}
                  {active && <span className="absolute inset-x-2 -bottom-px h-[2.5px] rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 max-w-4xl">
          {tab === "business" && (
            <Section title="Business Information" desc="Used on invoices and visible to buyers.">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Company name" value="Bazar Mela Foods Pvt Ltd" />
                <Field label="Trade name" value="Bazar Mela Foods" />
                <Field label="Business type" value="Pvt Ltd" />
                <Field label="Business email" value="ops@bazarmela.in" />
                <Field label="Primary contact" value="+91 98450 12345" />
                <Field label="Alternate contact" value="+91 80 4567 8900" />
                <div className="md:col-span-2"><Field label="Registered address" value="42, Industrial Estate, Whitefield, Bengaluru" /></div>
                <Field label="Pincode" value="560066" hint="City & state auto-fill from pincode" />
                <Field label="State" value="Karnataka" />
              </div>
              <div className="flex justify-end mt-5">
                <button className="h-10 px-5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow">Save changes</button>
              </div>
            </Section>
          )}

          {tab === "locations" && (
            <Section
              title={`Warehouse Locations (${locations.length})`}
              desc="All addresses where you store and ship from. The active location drives stock & fulfilment."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {locations.map((loc) => {
                  const meta = LOC_TYPE_META[loc.type];
                  const Icon = meta.Icon;
                  const isActive = loc.id === activeId;
                  return (
                    <div
                      key={loc.id}
                      className={cn(
                        "rounded-xl border p-4 transition-colors",
                        isActive ? "border-primary/40 bg-primary-light/30" : "border-border bg-card hover:bg-secondary/40"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn("h-10 w-10 rounded-lg grid place-items-center border shrink-0", meta.cls)}>
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="font-semibold text-[14px] text-foreground truncate">{loc.name}</div>
                            {isActive && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-success-light text-success border border-success/20">
                                <Star className="h-2.5 w-2.5 fill-current" /> Active
                              </span>
                            )}
                            <span className={cn("inline-flex items-center px-1.5 py-0.5 rounded-full text-[10.5px] font-semibold border", meta.cls)}>
                              {meta.label}
                            </span>
                          </div>
                          <div className="text-[12.5px] text-muted-foreground mt-1 leading-relaxed">
                            {loc.address}<br />
                            {loc.city}, {loc.state} — {loc.pincode}
                          </div>
                          <div className="text-[11.5px] text-foreground/70 mt-2 flex flex-wrap gap-x-3 gap-y-1">
                            <span className="font-medium">{loc.contactName}</span>
                            <span className="text-muted-foreground">+91 {loc.contactPhone}</span>
                          </div>
                        </div>
                      </div>
                      {!isActive && (
                        <button
                          onClick={() => locationStore.setActive(loc.id)}
                          className="mt-3 w-full h-8 rounded-lg border border-border text-[12px] font-semibold text-foreground/80 hover:bg-secondary/60 transition-colors"
                        >
                          Set as active
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setAddLocOpen(true)}
                className="mt-4 inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-dashed border-primary/40 text-primary text-[13px] font-semibold hover:bg-primary-light transition-colors"
              >
                <Plus className="h-4 w-4" /> Add a new location
              </button>
            </Section>
          )}

          {tab === "kyc" && (
            <>
              <Section title="Compliance & KYC" desc="Required for processing payments and listings.">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Field label="GST Number" value="29AABCH1234L1Z5" hint="Format validated · 15-character alphanumeric" />
                    <div className="mt-2"><StatusChip kind="verified" label="Verified" /></div>
                  </div>
                  <div>
                    <Field label="PAN Number" value="AABCH1234L" />
                    <div className="mt-2"><StatusChip kind="verified" label="Verified" /></div>
                  </div>
                  <div>
                    <Field label="Aadhaar Number" value="XXXX-XXXX-1234" hint="Re-enter to edit" />
                    <div className="mt-2"><StatusChip kind="verified" label="Verified" /></div>
                  </div>
                  <div>
                    <Field label="FSSAI License" value="10019011000789" />
                    <div className="mt-2 flex items-center gap-2"><StatusChip kind="pending" label="Renewal pending" /><span className="text-[11px] text-muted-foreground">Expires Jul 2026</span></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-5">
                  {["GST Certificate", "PAN Card", "Aadhaar (front/back)", "FSSAI License"].map(d => (
                    <div key={d} className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-border hover:border-primary/40 hover:bg-primary-light/30 transition-colors cursor-pointer">
                      <div className="h-9 w-9 rounded-md bg-primary-light text-primary grid place-items-center"><Upload className="h-4 w-4" /></div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-semibold text-foreground">{d}</div>
                        <div className="text-[11px] text-muted-foreground">PDF or image · max 5MB</div>
                      </div>
                      <StatusChip kind={d === "FSSAI License" ? "pending" : "verified"} label={d === "FSSAI License" ? "Pending" : "Verified"} />
                    </div>
                  ))}
                </div>
              </Section>
            </>
          )}

          {tab === "bank" && (
            <Section title={<div className="flex items-center gap-2"><Lock className="h-4 w-4 text-primary" /> Bank Details — secure</div> as any} desc="Encrypted at rest. Changes require re-verification.">
              <div className="rounded-xl bg-secondary/60 border border-border p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Account holder name" value="Bazar Mela Foods Pvt Ltd" />
                <Field label="Account number" value="XXXXXXXXX4567" hint="Re-enter to edit" />
                <Field label="IFSC code" value="HDFC0001234" hint="Bank name auto-fills" />
                <Field label="Bank name" value="HDFC Bank · Whitefield" />
                <div className="md:col-span-2 flex items-center gap-3 p-3 rounded-lg border border-dashed border-border bg-card cursor-pointer">
                  <div className="h-9 w-9 rounded-md bg-success-light text-success grid place-items-center"><Upload className="h-4 w-4" /></div>
                  <div className="flex-1">
                    <div className="text-[13px] font-semibold text-foreground">Cancelled cheque</div>
                    <div className="text-[11px] text-muted-foreground">cancelled-cheque.pdf · uploaded 14 Apr</div>
                  </div>
                  <StatusChip kind="verified" label="On file" />
                </div>
              </div>
              <div className="flex justify-end mt-5">
                <button className="h-10 px-5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow">Save bank details</button>
              </div>
            </Section>
          )}

          {tab === "team" && (
            <Section title="Team Members" desc="Invite teammates and manage roles.">
              <div className="space-y-2">
                {teamMembers.map(m => (
                  <div key={m.id} className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-secondary/40 transition-colors">
                    <div className="h-10 w-10 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-bold text-sm">{m.initials}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13.5px] font-semibold text-foreground">{m.name}</div>
                      <div className="text-[12px] text-muted-foreground">{m.email}</div>
                    </div>
                    <select defaultValue={m.role} className="h-9 px-2 rounded-lg border border-border bg-background text-[12.5px]">
                      {["Owner","Catalogue Manager","Operations","Finance","Viewer"].map(r => <option key={r}>{r}</option>)}
                    </select>
                    {m.role !== "Owner" && (
                      <button className="h-9 w-9 grid place-items-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                    )}
                  </div>
                ))}
              </div>
              <button className="mt-4 inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-dashed border-primary/40 text-primary text-[13px] font-semibold hover:bg-primary-light">
                <Plus className="h-4 w-4" /> Invite team member
              </button>
            </Section>
          )}
        </div>
      </div>
      {addLocOpen && <AddLocationModal onClose={() => setAddLocOpen(false)} />}
    </>
  );
}
