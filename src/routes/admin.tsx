import { createFileRoute, Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  FileCheck,
  Package,
  Boxes,
  Users,
  Building2,
  ShieldCheck,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Pill,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — CureBasket" },
      { name: "description", content: "Pharmacy admin: orders, prescriptions, inventory and verification." },
    ],
  }),
  component: AdminPanel,
});

const nav = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "rx", label: "Prescriptions", icon: FileCheck },
  { id: "orders", label: "Orders", icon: Package },
  { id: "inventory", label: "Inventory", icon: Boxes },
  { id: "users", label: "Users", icon: Users },
  { id: "locations", label: "Locations", icon: Building2 },
] as const;

function AdminPanel() {
  const [tab, setTab] = useState<typeof nav[number]["id"]>("overview");

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-background">
        <div className="h-16 px-5 flex items-center gap-2 border-b border-border">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight">CureBasket</p>
            <p className="text-[10px] text-muted-foreground leading-tight">Admin Console</p>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              className={`w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${
                tab === n.id ? "bg-primary-soft text-primary" : "text-foreground/80 hover:bg-muted"
              }`}
            >
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <Link to="/" className="block text-xs text-muted-foreground hover:text-primary">← Back to store</Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-border bg-background px-6 flex items-center justify-between">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input placeholder="Search orders, users, products…" className="w-full h-9 rounded-md border border-input bg-surface pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground hidden sm:inline">Pharmacy ops</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">D</div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {tab === "overview" && <Overview />}
          {tab === "rx" && <Prescriptions />}
          {tab === "orders" && <PlaceholderTable title="Orders" />}
          {tab === "inventory" && <Inventory />}
          {tab === "users" && <PlaceholderTable title="Users" />}
          {tab === "locations" && <Locations />}
        </main>
      </div>
    </div>
  );
}

function Overview() {
  const stats = [
    { label: "Orders today", value: "248", change: "+12%", icon: Package },
    { label: "Pending Rx", value: "37", change: "8 urgent", icon: FileCheck, accent: true },
    { label: "Active users", value: "12,840", change: "+3.4%", icon: Users },
    { label: "Revenue (MTD)", value: "₹14.2L", change: "+18%", icon: TrendingUp },
  ];
  return (
    <div>
      <h1 className="text-2xl font-bold">Overview</h1>
      <p className="mt-1 text-sm text-muted-foreground">Snapshot of pharmacy operations.</p>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-background p-5">
            <div className="flex items-center justify-between">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${s.accent ? "bg-accent-soft text-accent-foreground" : "bg-primary-soft text-primary"}`}>
                <s.icon className="h-4 w-4" />
              </div>
              <span className={`text-xs font-medium ${s.accent ? "text-accent-foreground" : "text-[var(--color-success)]"}`}>{s.change}</span>
            </div>
            <p className="mt-4 text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-background p-6">
          <h2 className="font-semibold">Recent orders</h2>
          <table className="mt-4 w-full text-sm">
            <thead className="text-xs text-muted-foreground">
              <tr><th className="text-left font-medium pb-2">Order</th><th className="text-left font-medium pb-2">Customer</th><th className="text-right font-medium pb-2">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                ["CB-04891", "Aarav S.", "Out for delivery"],
                ["CB-04890", "Priya M.", "Packed"],
                ["CB-04889", "Rohan K.", "Rx pending"],
                ["CB-04888", "Sneha P.", "Delivered"],
              ].map(([id, c, st]) => (
                <tr key={id} className="text-sm">
                  <td className="py-2.5 font-mono text-xs">{id}</td>
                  <td className="py-2.5">{c}</td>
                  <td className="py-2.5 text-right text-xs text-muted-foreground">{st}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-xl border border-border bg-background p-6">
          <h2 className="font-semibold">Pending prescriptions</h2>
          <ul className="mt-4 space-y-3">
            {[
              { id: "RX-9921", patient: "Meera Joshi", time: "2 min ago", urgent: true },
              { id: "RX-9920", patient: "Karan Verma", time: "12 min ago" },
              { id: "RX-9919", patient: "Sana Khan", time: "31 min ago" },
            ].map((r) => (
              <li key={r.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div>
                  <p className="text-sm font-semibold">{r.patient}</p>
                  <p className="text-xs text-muted-foreground">{r.id} · <Clock className="inline h-3 w-3" /> {r.time}</p>
                </div>
                {r.urgent && <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">Urgent</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Prescriptions() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Prescription verification</h1>
      <p className="mt-1 text-sm text-muted-foreground">Review and approve patient prescriptions.</p>

      <div className="mt-6 grid lg:grid-cols-[320px_1fr] gap-4">
        <div className="rounded-xl border border-border bg-background p-3">
          <div className="px-2 pb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Queue</h3>
            <span className="text-xs text-muted-foreground">37 pending</span>
          </div>
          <ul className="space-y-1">
            {[
              { id: "RX-9921", n: "Meera Joshi", t: "2 min", active: true },
              { id: "RX-9920", n: "Karan Verma", t: "12 min" },
              { id: "RX-9919", n: "Sana Khan", t: "31 min" },
              { id: "RX-9918", n: "Vikram Iyer", t: "44 min" },
              { id: "RX-9917", n: "Tara Shah", t: "1 hr" },
            ].map((r) => (
              <li key={r.id}>
                <button className={`w-full text-left rounded-md p-3 ${r.active ? "bg-primary-soft" : "hover:bg-muted"}`}>
                  <p className={`text-sm font-semibold ${r.active ? "text-primary" : ""}`}>{r.n}</p>
                  <p className="text-xs text-muted-foreground">{r.id} · {r.t} ago</p>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-background p-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-xs text-muted-foreground">RX-9921</p>
              <h2 className="text-lg font-bold">Meera Joshi</h2>
              <p className="text-xs text-muted-foreground">Submitted 2 min ago · Phone +91 98••• ••432</p>
            </div>
            <div className="flex gap-2">
              <button className="inline-flex items-center gap-1.5 h-9 rounded-md border border-input px-3 text-xs font-semibold hover:bg-muted text-destructive">
                <XCircle className="h-4 w-4" /> Reject
              </button>
              <button className="inline-flex items-center gap-1.5 h-9 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground hover:bg-primary/90">
                <CheckCircle2 className="h-4 w-4" /> Approve
              </button>
            </div>
          </div>

          <div className="mt-5 grid md:grid-cols-2 gap-5">
            <div className="aspect-[3/4] rounded-lg border border-border bg-muted flex items-center justify-center">
              <FileCheck className="h-16 w-16 text-muted-foreground" />
            </div>
            <div className="space-y-4 text-sm">
              <Field label="Doctor" value="Dr. R. Kapoor (MCI #45221)" />
              <Field label="Issue date" value="22 Apr 2026" />
              <Field label="Prescribed items" value="Azithral 500 × 5, Dolo 650 × 15" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Pharmacist remarks</p>
                <textarea rows={4} className="mt-1 w-full rounded-md border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Add notes for the patient or order team…" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-semibold">{value}</p>
    </div>
  );
}

function Inventory() {
  const items = [
    { name: "Paracip 500", sku: "PAR-500", stock: 1240, loc: "Mumbai · Delhi", status: "OK" },
    { name: "Azithral 500", sku: "AZI-500", stock: 84, loc: "Mumbai", status: "Low" },
    { name: "Otrivin Spray", sku: "OTR-NS", stock: 0, loc: "—", status: "Out" },
    { name: "Shelcal 500", sku: "SHE-500", stock: 612, loc: "Bangalore · Pune", status: "OK" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Inventory</h1>
          <p className="mt-1 text-sm text-muted-foreground">Multi-location stock across hubs.</p>
        </div>
        <button className="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">+ Add product</button>
      </div>
      <div className="mt-6 rounded-xl border border-border bg-background overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface text-xs text-muted-foreground">
            <tr>
              <th className="text-left font-medium px-5 py-3">Product</th>
              <th className="text-left font-medium px-5 py-3">SKU</th>
              <th className="text-right font-medium px-5 py-3">Stock</th>
              <th className="text-left font-medium px-5 py-3">Locations</th>
              <th className="text-right font-medium px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((i) => (
              <tr key={i.sku}>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary-soft text-primary"><Pill className="h-4 w-4" /></div>
                    <span className="font-semibold">{i.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 font-mono text-xs">{i.sku}</td>
                <td className="px-5 py-3 text-right">{i.stock}</td>
                <td className="px-5 py-3 text-xs text-muted-foreground">{i.loc}</td>
                <td className="px-5 py-3 text-right">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    i.status === "OK" ? "bg-primary-soft text-primary"
                    : i.status === "Low" ? "bg-accent-soft text-accent-foreground"
                    : "bg-destructive/10 text-destructive"
                  }`}>{i.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Locations() {
  const locs = [
    { name: "Mumbai Central Hub", addr: "Andheri East, MH", skus: 4280, orders: 142 },
    { name: "Delhi NCR Hub", addr: "Gurgaon, HR", skus: 3960, orders: 118 },
    { name: "Bangalore Hub", addr: "Whitefield, KA", skus: 3120, orders: 98 },
    { name: "Pune Hub", addr: "Hinjewadi, MH", skus: 2210, orders: 64 },
  ];
  return (
    <div>
      <h1 className="text-2xl font-bold">Locations</h1>
      <p className="mt-1 text-sm text-muted-foreground">Inventory hubs and fulfillment centers.</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {locs.map((l) => (
          <div key={l.name} className="rounded-xl border border-border bg-background p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{l.name}</h3>
                <p className="text-xs text-muted-foreground">{l.addr}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-xs text-muted-foreground">SKUs</p><p className="font-bold">{l.skus.toLocaleString()}</p></div>
              <div><p className="text-xs text-muted-foreground">Orders today</p><p className="font-bold">{l.orders}</p></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlaceholderTable({ title }: { title: string }) {
  return (
    <div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="mt-6 rounded-xl border border-border bg-background p-10 text-center">
        <p className="text-sm text-muted-foreground">{title} module — full table view.</p>
      </div>
    </div>
  );
}
