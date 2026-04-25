import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { User, MapPin, Package, FileText, Settings, LogOut, ChevronRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "My Account — CureBasket" },
      { name: "description", content: "Manage your profile, addresses, orders and prescriptions." },
    ],
  }),
  component: Dashboard,
});

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "orders", label: "Orders", icon: Package },
  { id: "prescriptions", label: "Prescriptions", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

function Dashboard() {
  const [tab, setTab] = useState<typeof tabs[number]["id"]>("orders");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl sm:text-3xl font-bold">My account</h1>
        <p className="mt-1 text-sm text-muted-foreground">Welcome back, Aarav</p>

        <div className="mt-8 grid lg:grid-cols-[260px_1fr] gap-8">
          <aside>
            <div className="rounded-xl border border-border bg-card p-3">
              <div className="flex items-center gap-3 p-3 mb-2 border-b border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">A</div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">Aarav Sharma</p>
                  <p className="text-xs text-muted-foreground truncate">aarav@example.com</p>
                </div>
              </div>
              <nav className="space-y-1">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      tab === t.id
                        ? "bg-primary-soft text-primary"
                        : "text-foreground/80 hover:bg-muted"
                    }`}
                  >
                    <t.icon className="h-4 w-4" /> {t.label}
                  </button>
                ))}
                <button className="w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted">
                  <LogOut className="h-4 w-4" /> Sign out
                </button>
              </nav>
            </div>
          </aside>

          <section>
            {tab === "profile" && <ProfileTab />}
            {tab === "addresses" && <AddressesTab />}
            {tab === "orders" && <OrdersTab />}
            {tab === "prescriptions" && <PrescriptionsTab />}
            {tab === "settings" && <Card title="Settings"><p className="text-sm text-muted-foreground">Notification & privacy preferences coming soon.</p></Card>}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Card({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

function ProfileTab() {
  return (
    <Card title="Profile information">
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          ["Full name", "Aarav Sharma"],
          ["Email", "aarav@example.com"],
          ["Phone", "+91 98765 43210"],
          ["Date of birth", "12 May 1992"],
        ].map(([l, v]) => (
          <label key={l} className="block">
            <span className="text-xs font-medium text-muted-foreground">{l}</span>
            <input defaultValue={v} className="mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </label>
        ))}
      </div>
      <button className="mt-6 h-10 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Save changes</button>
    </Card>
  );
}

function AddressesTab() {
  return (
    <Card title="Saved addresses" action={<button className="text-sm font-medium text-primary hover:underline">+ Add new</button>}>
      <div className="space-y-3">
        {[
          { tag: "Home", text: "12, Marine Drive, Apt 4B, Mumbai, MH 400020", default: true },
          { tag: "Office", text: "BKC One, 8th Floor, Mumbai, MH 400051" },
        ].map((a) => (
          <div key={a.text} className="flex items-start justify-between gap-4 rounded-lg border border-border p-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">{a.tag}</span>
                {a.default && <span className="rounded bg-primary-soft px-2 py-0.5 text-[10px] font-semibold text-primary">Default</span>}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{a.text}</p>
            </div>
            <button className="text-xs font-medium text-primary hover:underline">Edit</button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function OrdersTab() {
  const orders = [
    { id: "CB-2026-04891", date: "23 Apr 2026", items: 3, total: 412, status: "Out for delivery", color: "bg-accent text-accent-foreground" },
    { id: "CB-2026-04812", date: "18 Apr 2026", items: 2, total: 184, status: "Delivered", color: "bg-primary-soft text-primary" },
    { id: "CB-2026-04733", date: "11 Apr 2026", items: 5, total: 728, status: "Delivered", color: "bg-primary-soft text-primary" },
  ];
  return (
    <Card title="Order history">
      <div className="divide-y divide-border -mx-6">
        {orders.map((o) => (
          <Link to="/track" key={o.id} className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-muted/50">
            <div>
              <p className="text-sm font-semibold">{o.id}</p>
              <p className="text-xs text-muted-foreground">{o.date} · {o.items} items · ₹{o.total}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${o.color}`}>{o.status}</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
}

function PrescriptionsTab() {
  return (
    <Card title="Uploaded prescriptions" action={<Link to="/upload-prescription" className="text-sm font-medium text-primary hover:underline">+ Upload new</Link>}>
      <div className="grid sm:grid-cols-2 gap-3">
        {[
          { name: "Rx_Apr_2026.pdf", date: "23 Apr 2026", status: "Verified", color: "text-[var(--color-success)]" },
          { name: "Rx_Mar_2026.jpg", date: "12 Mar 2026", status: "Verified", color: "text-[var(--color-success)]" },
          { name: "Rx_pending.pdf", date: "01 May 2026", status: "Pending", color: "text-accent-foreground" },
        ].map((r) => (
          <div key={r.name} className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-soft text-primary">
                <FileText className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.date}</p>
              </div>
            </div>
            <p className={`mt-2 text-xs font-semibold ${r.color}`}>{r.status}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
