import _himalayanPinkSalt from "@/assets/himalayan-pink-salt.jpg";
import _kashmiriSaffron from "@/assets/kashmiri-saffron.jpg";
import _a2CowGhee from "@/assets/a2-cow-ghee.jpg";

const himalayanPinkSalt = _himalayanPinkSalt.src;
const kashmiriSaffron = _kashmiriSaffron.src;
const a2CowGhee = _a2CowGhee.src;

// Seeded mock data for the vendor portal

export type OrderStatus = "received" | "confirmed" | "packed" | "dispatched" | "delivered" | "cancelled";
export type ApprovalStatus = "submitted" | "review" | "approved" | "rejected";
export type ProductStatus = "active" | "draft" | "inactive";

export const vendor = {
  name: "Bazar Mela Foods Pvt Ltd",
  trade: "Bazar Mela Foods",
  initials: "BM",
  email: "ops@bazarmela.in",
  city: "Bengaluru, KA",
  rating: 4.8,
};

export const kpis = {
  revenue: 1845200,
  revenueDelta: 12.4,
  orders: 318,
  ordersDelta: 8.1,
  aov: 5803,
  aovDelta: 4.0,
  fulfilment: 96.2,
  fulfilmentDelta: -1.1,
};

const months = ["Mar 18", "Mar 25", "Apr 1", "Apr 8", "Apr 15", "Apr 22", "Apr 29", "May 6", "May 13"];
export const revenueTrend = months.map((m, i) => ({
  date: m,
  revenue: Math.round(120000 + Math.sin(i / 1.5) * 40000 + i * 9000 + ((i * 7919 + 3) % 12000)),
  prev: Math.round(110000 + Math.cos(i / 1.6) * 30000 + i * 6500),
}));

export const ordersByStatus = [
  { name: "Delivered", value: 184, color: "hsl(var(--success))" },
  { name: "Dispatched", value: 42, color: "hsl(22 100% 55%)" },
  { name: "Packed", value: 28, color: "hsl(var(--warning))" },
  { name: "Confirmed", value: 36, color: "hsl(var(--indigo))" },
  { name: "Received", value: 21, color: "hsl(var(--info))" },
  { name: "Cancelled", value: 7, color: "hsl(var(--destructive))" },
];

export const topProducts = [
  { name: "Alphonso Mango — 5kg", revenue: 284500 },
  { name: "Cold Pressed Olive Oil 1L", revenue: 226400 },
  { name: "Basmati Rice Premium 25kg", revenue: 198200 },
  { name: "Himalayan Pink Salt 5kg", revenue: 142300 },
  { name: "Organic Turmeric 2kg", revenue: 121600 },
  { name: "Mixed Nuts Premium 1kg", revenue: 109800 },
  { name: "Ghee A2 Cow 1L", revenue: 98300 },
  { name: "Jaggery Powder 5kg", revenue: 81200 },
];

export const categoryBreakdown = [
  { category: "Rice & Rice Prodcuts", retail: 280000, hospitality: 190000, qsr: 145000 },
  { category: "Dairy", retail: 165000, hospitality: 240000, qsr: 90000 },
  { category: "Masalas & Salt", retail: 130000, hospitality: 95000, qsr: 70000 },
  { category: "Fruits & Vegitables", retail: 220000, hospitality: 310000, qsr: 180000 },
  { category: "Edible Oils", retail: 180000, hospitality: 150000, qsr: 110000 },
];

export const products = [
  { id: "P-1042", name: "Alphonso Mango — Premium Grade", sku: "FRT-ALP-5KG", category: "Fruits & Vegitables", price: 1450, mrp: 1799, moq: 4, stock: 124, max: 200, gst: 5, status: "active" as ProductStatus, image: "🥭", thumbnail: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80&auto=format&fit=crop" },
  { id: "P-1043", name: "Cold Pressed Extra Virgin Olive Oil", sku: "OIL-OLV-1L", category: "Edible Oils", price: 890, mrp: 1099, moq: 6, stock: 58, max: 120, gst: 18, status: "active" as ProductStatus, image: "🫒", thumbnail: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80&auto=format&fit=crop" },
  { id: "P-1044", name: "Basmati Rice — Aged 24 months", sku: "STA-BSM-25KG", category: "Rice & Rice Prodcuts", price: 2400, mrp: 2899, moq: 2, stock: 36, max: 80, gst: 5, status: "active" as ProductStatus, image: "🍚", thumbnail: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80&auto=format&fit=crop" },
  { id: "P-1045", name: "Himalayan Pink Salt — Fine Grain", sku: "SPC-HMS-5KG", category: "Masalas & Salt", price: 320, mrp: 420, moq: 12, stock: 18, max: 100, gst: 5, status: "active" as ProductStatus, image: "🧂", thumbnail: himalayanPinkSalt },
  { id: "P-1046", name: "Organic Turmeric Powder", sku: "SPC-TUR-2KG", category: "Masalas & Salt", price: 480, mrp: 599, moq: 10, stock: 92, max: 150, gst: 5, status: "active" as ProductStatus, image: "🟡", thumbnail: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&q=80&auto=format&fit=crop" },
  { id: "P-1047", name: "Mixed Nuts Premium Selection", sku: "DRY-MIX-1KG", category: "Dry Fruits & Nuts", price: 1180, mrp: 1450, moq: 6, stock: 64, max: 100, gst: 12, status: "active" as ProductStatus, image: "🥜", thumbnail: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=80&auto=format&fit=crop" },
  { id: "P-1048", name: "A2 Cow Ghee — Bilona Method", sku: "DRY-GHE-1L", category: "Dairy", price: 1650, mrp: 1999, moq: 4, stock: 42, max: 80, gst: 12, status: "active" as ProductStatus, image: "🧈", thumbnail: a2CowGhee },
  { id: "P-1049", name: "Jaggery Powder — Organic", sku: "STA-JAG-5KG", category: "Sugar", price: 540, mrp: 680, moq: 8, stock: 8, max: 60, gst: 5, status: "draft" as ProductStatus, image: "🟫", thumbnail: "https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?w=600&q=80&auto=format&fit=crop" },
  { id: "P-1050", name: "Saffron — Kashmiri Mongra", sku: "SPC-SAF-10G", category: "Masalas & Salt", price: 2890, mrp: 3499, moq: 4, stock: 22, max: 50, gst: 12, status: "active" as ProductStatus, image: "🌺", thumbnail: kashmiriSaffron },
];

export const orders = [
  { id: "ORD-29481", buyer: "Marriott Hotels — Whitefield", buyerType: "Hospitality", items: 14, value: 184500, date: "2026-04-18", expected: "2026-04-22", status: "received" as OrderStatus },
  { id: "ORD-29480", buyer: "Reliance Smart — HSR Layout", buyerType: "Retail", items: 22, value: 326800, date: "2026-04-18", expected: "2026-04-21", status: "confirmed" as OrderStatus },
  { id: "ORD-29478", buyer: "Taj Vivanta — Bengaluru", buyerType: "Hospitality", items: 9, value: 142300, date: "2026-04-17", expected: "2026-04-20", status: "packed" as OrderStatus },
  { id: "ORD-29475", buyer: "Burger Singh — 12 outlets", buyerType: "QSR", items: 38, value: 412900, date: "2026-04-17", expected: "2026-04-19", status: "dispatched" as OrderStatus },
  { id: "ORD-29472", buyer: "ITC Gardenia", buyerType: "Hospitality", items: 11, value: 98400, date: "2026-04-16", expected: "2026-04-18", status: "delivered" as OrderStatus },
  { id: "ORD-29469", buyer: "BigBasket B2B", buyerType: "Retail", items: 46, value: 528400, date: "2026-04-15", expected: "2026-04-17", status: "delivered" as OrderStatus },
  { id: "ORD-29465", buyer: "Cafe Coffee Day — Central", buyerType: "QSR", items: 18, value: 184200, date: "2026-04-14", expected: "2026-04-16", status: "delivered" as OrderStatus },
  { id: "ORD-29460", buyer: "Oberoi Hotels", buyerType: "Hospitality", items: 7, value: 87600, date: "2026-04-12", expected: "2026-04-14", status: "cancelled" as OrderStatus },
];

export const notifications = [
  { id: 1, kind: "order" as const, unread: true, title: "New order from Marriott Hotels", body: "ORD-29481 · ₹1,84,500 · 14 items · Expected by 22 Apr", time: "12 min ago" },
  { id: 2, kind: "approval" as const, unread: true, title: "Product listing approved", body: "Alphonso Mango — Premium Grade is now live in the catalogue.", time: "1 hr ago" },
  { id: 3, kind: "order" as const, unread: true, title: "Reliance Smart confirmed PO", body: "ORD-29480 moved to Confirmed. Pack by 19 Apr.", time: "2 hr ago" },
  { id: 4, kind: "system" as const, unread: false, title: "GST certificate verified", body: "Your KYC is complete. You can now list across all categories.", time: "Yesterday" },
  { id: 5, kind: "approval" as const, unread: false, title: "Price change request submitted", body: "Cold Pressed Olive Oil — ₹890 → ₹920. Under review.", time: "Yesterday" },
  { id: 6, kind: "order" as const, unread: false, title: "Delivery completed", body: "ORD-29472 · ITC Gardenia signed POD attached.", time: "2 days ago" },
  { id: 7, kind: "system" as const, unread: false, title: "New buyer reach", body: "You are now visible to 124 new buyers in Karnataka.", time: "3 days ago" },
];

export const approvals = [
  { id: "AP-501", item: "Saffron — Kashmiri Mongra", type: "Product Listing", date: "2026-04-18", reviewer: null, status: "submitted" as ApprovalStatus },
  { id: "AP-500", item: "Jaggery Powder — Organic", type: "Product Listing", date: "2026-04-17", reviewer: null, status: "submitted" as ApprovalStatus },
  { id: "AP-498", item: "Olive Oil price change", type: "Price Change", date: "2026-04-17", reviewer: "Anita R.", status: "review" as ApprovalStatus },
  { id: "AP-497", item: "FSSAI License Renewal", type: "Document", date: "2026-04-16", reviewer: "Karthik S.", status: "review" as ApprovalStatus },
  { id: "AP-495", item: "Alphonso Mango Premium", type: "Product Listing", date: "2026-04-15", reviewer: "Anita R.", status: "approved" as ApprovalStatus },
  { id: "AP-494", item: "Bank Account Update", type: "Document", date: "2026-04-14", reviewer: "Compliance", status: "approved" as ApprovalStatus },
  { id: "AP-490", item: "Bulk Discount Policy", type: "Price Change", date: "2026-04-12", reviewer: "Anita R.", status: "rejected" as ApprovalStatus, reason: "Discount slab below platform minimum margin (8%). Please revise to ≥12% buyer price." },
];

export const media = [
  { id: "M-01", name: "alphonso-hero.jpg", type: "image" as const, size: "2.4 MB", date: "Apr 18", tag: "🥭", linked: 3 },
  { id: "M-02", name: "olive-oil-bottle.jpg", type: "image" as const, size: "1.8 MB", date: "Apr 17", tag: "🫒", linked: 2 },
  { id: "M-03", name: "rice-pack-2400.jpg", type: "image" as const, size: "3.1 MB", date: "Apr 17", tag: "🍚", linked: 1 },
  { id: "M-04", name: "salt-grain-detail.jpg", type: "image" as const, size: "1.2 MB", date: "Apr 16", tag: "🧂", linked: 1 },
  { id: "M-05", name: "turmeric-powder.jpg", type: "image" as const, size: "1.6 MB", date: "Apr 16", tag: "🟡", linked: 2 },
  { id: "M-06", name: "facility-tour.mp4", type: "video" as const, size: "8.4 MB", date: "Apr 15", tag: "🎬", linked: 0 },
  { id: "M-07", name: "ghee-jar-lifestyle.jpg", type: "image" as const, size: "2.2 MB", date: "Apr 14", tag: "🧈", linked: 2 },
  { id: "M-08", name: "fssai-certificate.pdf", type: "document" as const, size: "640 KB", date: "Apr 12", tag: "📄", linked: 0 },
  { id: "M-09", name: "saffron-strands.jpg", type: "image" as const, size: "1.9 MB", date: "Apr 10", tag: "🌺", linked: 1 },
  { id: "M-10", name: "nuts-flatlay.jpg", type: "image" as const, size: "2.7 MB", date: "Apr 09", tag: "🥜", linked: 1 },
  { id: "M-11", name: "warehouse-overview.mp4", type: "video" as const, size: "12.1 MB", date: "Apr 06", tag: "🎬", linked: 0 },
  { id: "M-12", name: "jaggery-block.jpg", type: "image" as const, size: "1.4 MB", date: "Apr 05", tag: "🟫", linked: 1 },
];

export const teamMembers = [
  { id: 1, name: "Rahul Mehta", email: "rahul@bazarmela.in", role: "Owner", initials: "RM" },
  { id: 2, name: "Anita Rao", email: "anita@bazarmela.in", role: "Catalogue Manager", initials: "AR" },
  { id: 3, name: "Karthik Suresh", email: "karthik@bazarmela.in", role: "Operations", initials: "KS" },
  { id: 4, name: "Priya Nair", email: "priya@bazarmela.in", role: "Finance", initials: "PN" },
];

export const formatINR = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

export const statusMeta: Record<OrderStatus, { label: string; cls: string }> = {
  received:   { label: "Received",   cls: "bg-info-light text-info border-info/20" },
  confirmed:  { label: "Confirmed",  cls: "bg-indigo-light text-indigo border-indigo/20" },
  packed:     { label: "Packed",     cls: "bg-warning-light text-warning border-warning/20" },
  dispatched: { label: "Dispatched", cls: "bg-primary-light text-primary border-primary/20" },
  delivered:  { label: "Delivered",  cls: "bg-success-light text-success border-success/20" },
  cancelled:  { label: "Cancelled",  cls: "bg-destructive/10 text-destructive border-destructive/20" },
};
