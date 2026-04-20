"use client";

import { Topbar } from "@/components/portal/Topbar";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Bell, Mail, MessageSquare, Globe, Lock, Trash2, KeyRound, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { usePersistentState } from "@/hooks/use-persistent-state";

type Tab = "notifications" | "security" | "preferences" | "danger";
const TABS: { key: Tab; label: string; icon: any }[] = [
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security", label: "Security", icon: Lock },
  { key: "preferences", label: "Preferences", icon: Globe },
  { key: "danger", label: "Danger Zone", icon: Trash2 },
];

export default function Settings() {
  const [tab, setTab] = useState<Tab>("notifications");
  const [prefs, setPrefs] = usePersistentState("bm.settings.notifications", {
    orderEmail: true, orderSms: true, orderPush: true,
    approvalEmail: true, approvalSms: false, approvalPush: true,
    payoutEmail: true, payoutSms: true, payoutPush: false,
    marketingEmail: false, marketingSms: false, marketingPush: false,
  });
  const [language, setLanguage] = usePersistentState("bm.settings.language", "en");
  const [timezone, setTimezone] = usePersistentState("bm.settings.timezone", "Asia/Kolkata");
  const [currency, setCurrency] = usePersistentState("bm.settings.currency", "INR");
  const [twoFA, setTwoFA] = usePersistentState("bm.settings.twoFA", true);

  const togglePref = (k: keyof typeof prefs) => setPrefs(p => ({ ...p, [k]: !p[k] }));

  return (
    <>
      <Topbar title="Settings" subtitle="Notifications, security, language and account controls" />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-5">
          {/* Side tabs */}
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
            {TABS.map(t => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button key={t.key} onClick={() => setTab(t.key)} className={cn(
                  "flex items-center gap-2 px-3 py-2.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all",
                  active ? "bg-primary-light text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}>
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </nav>

          <div className="space-y-5 max-w-3xl">
            {tab === "notifications" && (
              <Section title="Notification preferences" desc="Choose how Bazar Mela should reach you for each event.">
                <div className="rounded-xl border border-border bg-card overflow-hidden shadow-soft">
                  <div className="hidden sm:grid grid-cols-[1fr_72px_72px_72px] px-5 py-3 bg-secondary/60 text-[11px] font-bold uppercase tracking-wider text-muted-foreground items-center">
                    <div>Event</div>
                    <div className="flex flex-col items-center gap-0.5"><Mail className="h-3.5 w-3.5" /><span className="text-[10px]">Email</span></div>
                    <div className="flex flex-col items-center gap-0.5"><MessageSquare className="h-3.5 w-3.5" /><span className="text-[10px]">SMS</span></div>
                    <div className="flex flex-col items-center gap-0.5"><Smartphone className="h-3.5 w-3.5" /><span className="text-[10px]">Push</span></div>
                  </div>
                  <ul className="divide-y divide-border">
                    {[
                      { k: "order", label: "New orders & status changes", desc: "Get notified for every PO" },
                      { k: "approval", label: "Approvals & rejections", desc: "Listings and document review updates" },
                      { k: "payout", label: "Payouts & invoices", desc: "Settlement and payment events" },
                      { k: "marketing", label: "Tips, news & promotions", desc: "Occasional product updates" },
                    ].map(row => (
                      <li key={row.k} className="grid grid-cols-1 sm:grid-cols-[1fr_72px_72px_72px] gap-3 px-5 py-4 items-center hover:bg-secondary/30 transition-colors">
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-semibold text-foreground">{row.label}</div>
                          <div className="text-[11.5px] text-muted-foreground mt-0.5">{row.desc}</div>
                        </div>
                        {(["Email","Sms","Push"] as const).map((suffix) => {
                          const key = `${row.k}${suffix}` as keyof typeof prefs;
                          return (
                            <div key={suffix} className="flex sm:justify-center items-center gap-2">
                              <Toggle on={prefs[key]} onClick={() => togglePref(key)} />
                              <span className="sm:hidden text-[12px] font-medium text-muted-foreground">{suffix === "Sms" ? "SMS" : suffix}</span>
                            </div>
                          );
                        })}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-end">
                  <button onClick={() => toast.success("Preferences saved")} className="h-10 px-5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow">Save preferences</button>
                </div>
              </Section>
            )}

            {tab === "security" && (
              <>
                <Section title="Password" desc="Use a strong, unique password.">
                  <form onSubmit={(e) => { e.preventDefault(); toast.success("Password updated"); }} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Current password"><input type="password" placeholder="••••••••" className={inputCls} /></Field>
                    <div />
                    <Field label="New password" hint="At least 12 characters with a number and symbol"><input type="password" placeholder="••••••••" className={inputCls} /></Field>
                    <Field label="Confirm new password"><input type="password" placeholder="••••••••" className={inputCls} /></Field>
                    <div className="sm:col-span-2 flex justify-end">
                      <button type="submit" className="h-10 px-5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow inline-flex items-center gap-2"><KeyRound className="h-4 w-4" /> Update password</button>
                    </div>
                  </form>
                </Section>
                <Section title="Two-factor authentication" desc="Add an extra step to keep your store secure.">
                  <div className="flex items-center justify-between gap-3 p-4 rounded-lg border border-border bg-secondary/40">
                    <div>
                      <div className="text-[13.5px] font-semibold text-foreground">Authenticator app</div>
                      <div className="text-[12px] text-muted-foreground">Use Google Authenticator, 1Password, or Authy.</div>
                    </div>
                    <Toggle on={twoFA} onClick={() => { setTwoFA(v=>!v); toast.success(twoFA ? "2FA disabled" : "2FA enabled"); }} />
                  </div>
                </Section>
              </>
            )}

            {tab === "preferences" && (
              <Section title="Preferences" desc="Localise the dashboard to your team.">
                <form onSubmit={(e) => { e.preventDefault(); toast.success("Preferences saved"); }} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Language">
                    <select value={language} onChange={e => setLanguage(e.target.value)} className={inputCls}>
                      <option value="en">English</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                      <option value="kn">ಕನ್ನಡ (Kannada)</option>
                      <option value="ta">தமிழ் (Tamil)</option>
                    </select>
                  </Field>
                  <Field label="Timezone">
                    <select value={timezone} onChange={e => setTimezone(e.target.value)} className={inputCls}>
                      <option>Asia/Kolkata</option>
                      <option>Asia/Dubai</option>
                      <option>Asia/Singapore</option>
                    </select>
                  </Field>
                  <Field label="Currency">
                    <select value={currency} onChange={e => setCurrency(e.target.value)} className={inputCls}>
                      <option value="INR">INR · ₹ Indian Rupee</option>
                      <option value="USD">USD · $ US Dollar</option>
                      <option value="AED">AED · د.إ Dirham</option>
                    </select>
                  </Field>
                  <Field label="Date format">
                    <select className={inputCls}><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select>
                  </Field>
                  <div className="sm:col-span-2 flex justify-end">
                    <button type="submit" className="h-10 px-5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-glow">Save preferences</button>
                  </div>
                </form>
              </Section>
            )}

            {tab === "danger" && (
              <Section title="Danger zone" desc="Irreversible actions for your vendor account.">
                <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 sm:p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[13.5px] font-semibold text-foreground">Pause store</div>
                      <div className="text-[12px] text-muted-foreground">Temporarily hide all listings from buyers.</div>
                    </div>
                    <button onClick={() => toast("Store paused")} className="h-10 px-4 rounded-lg border border-destructive/40 text-destructive text-[13px] font-semibold hover:bg-destructive/10 self-start sm:self-auto">Pause store</button>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-destructive/20">
                    <div>
                      <div className="text-[13.5px] font-semibold text-foreground">Delete vendor account</div>
                      <div className="text-[12px] text-muted-foreground">Permanently remove your account and all data.</div>
                    </div>
                    <button onClick={() => toast.error("Action requires confirmation by support")} className="h-10 px-4 rounded-lg bg-destructive text-destructive-foreground text-[13px] font-semibold hover:opacity-90 inline-flex items-center gap-2 self-start sm:self-auto">
                      <Trash2 className="h-4 w-4" /> Delete account
                    </button>
                  </div>
                </div>
              </Section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const inputCls = "w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/40";

function Section({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <div>
        <div className="font-bold text-[15px] text-foreground">{title}</div>
        {desc && <div className="text-[12.5px] text-muted-foreground">{desc}</div>}
      </div>
      {children}
    </section>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[12px] font-semibold text-foreground/80 mb-1.5">{label}</div>
      {children}
      {hint && <div className="text-[11px] text-muted-foreground mt-1">{hint}</div>}
    </label>
  );
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        on ? "bg-primary" : "bg-muted-foreground/30"
      )}
    >
      <span
        className={cn(
          "inline-block h-5 w-5 rounded-full bg-white shadow-soft transition-transform duration-200 ease-out",
          on ? "translate-x-[22px]" : "translate-x-0.5"
        )}
      />
    </button>
  );
}
