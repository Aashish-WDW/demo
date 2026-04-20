"use client";

import { Topbar } from "@/components/portal/Topbar";
import { media as allMedia } from "@/data/seed";
import { Upload, Search, Link2, Trash2, Copy, ImageIcon } from "lucide-react";
import { useMemo, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const TABS = ["All", "Untagged", "Linked"] as const;

type UploadedImage = {
  id: string;
  name: string;
  size: string;
  date: string;
  url: string;
  linked: 0;
};

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export default function MediaBucket() {
  const [tab, setTab] = useState<typeof TABS[number]>("All");
  const [q, setQ] = useState("");
  const [uploaded, setUploaded] = useState<UploadedImage[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const seedImages = useMemo(() => allMedia.filter(m => m.type === "image"), []);

  const allImages = useMemo(() => [
    ...uploaded.map(u => ({ ...u, type: "image" as const, tag: null as string | null, isUpload: true })),
    ...seedImages.map(m => ({ ...m, url: null as string | null, isUpload: false })),
  ], [uploaded, seedImages]);

  const filtered = useMemo(() => allImages.filter(m => {
    if (tab === "Untagged" && m.linked > 0) return false;
    if (tab === "Linked" && m.linked === 0) return false;
    if (q && !m.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [allImages, tab, q]);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) return;
    const valid: UploadedImage[] = [];
    const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
    Array.from(files).forEach(f => {
      if (!ACCEPTED.includes(f.type)) {
        toast.error(`${f.name}: only JPG, PNG, WebP allowed`);
        return;
      }
      if (f.size > MAX_BYTES) {
        toast.error(`${f.name}: exceeds 5 MB`);
        return;
      }
      valid.push({
        id: `U-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: f.name,
        size: formatSize(f.size),
        date: today,
        url: URL.createObjectURL(f),
        linked: 0,
      });
    });
    if (valid.length > 0) {
      setUploaded(prev => [...valid, ...prev]);
      toast.success(`${valid.length} image${valid.length > 1 ? "s" : ""} uploaded`);
    }
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const onPickClick = () => inputRef.current?.click();

  const removeUploaded = (id: string) => {
    setUploaded(prev => {
      const item = prev.find(p => p.id === id);
      if (item) URL.revokeObjectURL(item.url);
      return prev.filter(p => p.id !== id);
    });
  };

  const copyUrl = (url: string | null) => {
    if (!url) {
      toast("Demo asset — no URL available");
      return;
    }
    navigator.clipboard?.writeText(url).then(() => toast.success("URL copied"));
  };

  const totalCount = allImages.length;
  const untaggedCount = allImages.filter(m => m.linked === 0).length;

  return (
    <>
      <Topbar title="Media Bucket" subtitle={`${totalCount} images · ${untaggedCount} untagged`} />
      <div className="flex-1 px-4 sm:px-6 py-5 sm:py-6">
        {/* Upload zone */}
        <div
          onClick={onPickClick}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={cn(
            "rounded-xl border-2 border-dashed p-6 sm:p-8 text-center mb-6 cursor-pointer transition-all",
            dragOver
              ? "border-primary bg-primary-light scale-[1.01] shadow-glow"
              : "border-primary/30 bg-primary-light/40 hover:bg-primary-light/60"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={(e) => { handleFiles(e.target.files); e.target.value = ""; }}
            className="hidden"
          />
          <div className="mx-auto h-12 w-12 rounded-full bg-gradient-primary grid place-items-center shadow-glow mb-3">
            <Upload className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="font-semibold text-foreground">{dragOver ? "Drop to upload" : "Drop images here, or click to browse"}</div>
          <div className="text-[12.5px] text-muted-foreground mt-1">JPG, PNG, WebP · max 5 MB per image</div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <div className="inline-flex p-1 rounded-xl bg-secondary">
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)} className={cn(
                "px-3.5 py-1.5 rounded-lg text-[12.5px] font-medium transition-all",
                tab === t ? "bg-card text-foreground shadow-soft" : "text-muted-foreground hover:text-foreground"
              )}>{t}</button>
            ))}
          </div>
          <div className="relative flex-1 min-w-[220px] max-w-md ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by filename…" className="w-full h-10 pl-10 pr-4 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/15" />
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filtered.map(m => (
              <div key={m.id} className="group rounded-xl border border-border bg-card overflow-hidden hover:shadow-elevated transition-all">
                <div className="aspect-square bg-gradient-to-br from-secondary to-primary-light/40 grid place-items-center text-5xl relative overflow-hidden">
                  {"url" in m && m.url ? (
                    <img src={m.url} alt={m.name} className="absolute inset-0 h-full w-full object-cover" />
                  ) : (
                    <span>{(m as any).tag ?? <ImageIcon className="h-8 w-8 text-muted-foreground" />}</span>
                  )}
                  {(m as any).isUpload && (
                    <span className="absolute top-2 left-2 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-success text-success-foreground uppercase">New</span>
                  )}
                  {m.linked === 0 && !(m as any).isUpload && (
                    <span className="absolute top-2 right-2 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-warning text-warning-foreground uppercase">Untagged</span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-2 flex gap-1 bg-gradient-to-t from-foreground/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => copyUrl((m as any).url)} className="flex-1 h-7 rounded bg-card/95 text-[10.5px] font-semibold text-foreground inline-flex items-center justify-center gap-1"><Copy className="h-3 w-3" /> URL</button>
                    <button className="flex-1 h-7 rounded bg-card/95 text-[10.5px] font-semibold text-foreground inline-flex items-center justify-center gap-1"><Link2 className="h-3 w-3" /> Link</button>
                    <button
                      onClick={() => (m as any).isUpload ? removeUploaded(m.id) : toast("Demo asset can't be deleted")}
                      className="h-7 w-7 rounded bg-card/95 text-destructive grid place-items-center"
                    ><Trash2 className="h-3 w-3" /></button>
                  </div>
                </div>
                <div className="p-2.5">
                  <div className="text-[12px] font-medium text-foreground truncate">{m.name}</div>
                  <div className="flex items-center justify-between text-[10.5px] text-muted-foreground mt-0.5">
                    <span>{m.size}</span>
                    <span>{m.date}</span>
                  </div>
                  {m.linked > 0 && (
                    <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-primary bg-primary-light px-1.5 py-0.5 rounded">
                      Linked to {m.linked} product{m.linked > 1 ? "s" : ""}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center rounded-2xl border-2 border-dashed border-border bg-card/50">
            <ImageIcon className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <div className="font-semibold text-foreground">No images match these filters</div>
            <div className="text-[13px] text-muted-foreground mt-1">Try a different search or upload your first image.</div>
          </div>
        )}
      </div>
    </>
  );
}
