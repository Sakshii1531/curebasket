import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { categories, medicines } from "@/lib/data";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Clock,
  Search,
  Upload,
  ArrowRight,
  Pill,
  Heart,
  Stethoscope,
  Sparkles,
  Activity,
  Droplet,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CureBasket — Trusted Online Pharmacy & Medicines Delivery" },
      { name: "description", content: "Order authentic medicines, wellness products and prescriptions online. Verified pharmacy, secure payments, fast delivery." },
      { property: "og:title", content: "CureBasket — Trusted Online Pharmacy" },
      { property: "og:description", content: "Verified pharmacy delivering authentic medicines to your doorstep." },
    ],
  }),
  component: HomePage,
});

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  otc: Pill,
  rx: Stethoscope,
  wellness: Heart,
  devices: Activity,
  personal: Sparkles,
  diabetes: Droplet,
};

function HomePage() {
  const featured = medicines.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-gradient-to-b from-primary-soft/60 to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-background border border-border px-3 py-1 text-xs font-medium text-primary">
                <ShieldCheck className="h-3.5 w-3.5" /> Licensed & Verified Pharmacy
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                Healthcare, <br className="hidden sm:block" />
                delivered with <span className="text-primary">care</span>.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl">
                Search 50,000+ authentic medicines, upload your prescription, and get verified delivery — usually within 24 hours.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    placeholder="Search for Paracetamol, Vitamins…"
                    className="w-full h-12 rounded-md border border-input bg-background pl-10 pr-4 text-sm shadow-soft focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <Link
                  to="/medicines"
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-soft"
                >
                  Search <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <Link
                to="/upload-prescription"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                <Upload className="h-4 w-4" /> Have a prescription? Upload it →
              </Link>

              <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                {[
                  { n: "50K+", l: "Medicines" },
                  { n: "1.2M", l: "Customers" },
                  { n: "4.8★", l: "Rated" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="text-2xl font-bold text-foreground">{s.n}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-3xl" />
              <div className="relative grid grid-cols-2 gap-4">
                {[
                  { icon: ShieldCheck, t: "Verified Pharmacy", d: "Every order checked by licensed pharmacists." },
                  { icon: Truck, t: "Fast Delivery", d: "Same-day in metro cities." },
                  { icon: CreditCard, t: "Secure Payments", d: "PCI-DSS compliant gateways." },
                  { icon: Clock, t: "24/7 Support", d: "Talk to our care team anytime." },
                ].map((c) => (
                  <div key={c.t} className="rounded-xl border border-border bg-card p-5 shadow-card">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold">{c.t}</h3>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Shop by category</h2>
              <p className="mt-1 text-sm text-muted-foreground">Browse our curated healthcare ranges.</p>
            </div>
            <Link to="/medicines" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((c) => {
              const Icon = categoryIcons[c.id] ?? Pill;
              return (
                <Link
                  key={c.id}
                  to="/medicines"
                  className="group rounded-xl border border-border bg-card p-5 hover:border-primary hover:shadow-card transition-all"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold">{c.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{c.count} products</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured */}
        <section className="bg-surface border-y border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">Featured medicines</h2>
                <p className="mt-1 text-sm text-muted-foreground">Trusted brands at fair prices.</p>
              </div>
              <Link to="/medicines" className="text-sm font-medium text-primary hover:underline">View all →</Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {featured.map((m) => (
                <ProductCard key={m.id} m={m} />
              ))}
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="rounded-2xl border border-border bg-card p-8 lg:p-12 grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, t: "Verified pharmacy", d: "DL-licensed and ISO certified operations." },
              { icon: CreditCard, t: "Secure payments", d: "256-bit encryption and PCI-compliant gateways." },
              { icon: Truck, t: "On-time delivery", d: "Tracked, temperature-safe and discreet." },
            ].map((t) => (
              <div key={t.t} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <t.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{t.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ProductCard({ m }: { m: typeof medicines[number] }) {
  return (
    <Link
      to="/medicines/$id"
      params={{ id: m.id }}
      className="group flex flex-col rounded-xl border border-border bg-card p-4 hover:border-primary hover:shadow-card transition-all"
    >
      <div className="relative aspect-square rounded-lg bg-primary-soft/40 flex items-center justify-center mb-3">
        <Pill className="h-12 w-12 text-primary/60" />
        {m.tag && (
          <span className="absolute top-2 left-2 rounded-md bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
            {m.tag}
          </span>
        )}
        {m.rxRequired && (
          <span className="absolute top-2 right-2 rounded-md bg-background border border-border px-2 py-0.5 text-[10px] font-medium text-foreground">
            Rx
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground">{m.brand}</p>
      <h3 className="mt-0.5 text-sm font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
        {m.name}
      </h3>
      <p className="mt-1 text-xs text-muted-foreground">{m.unit}</p>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-base font-bold">₹{m.price}</span>
        {m.mrp > m.price && <span className="text-xs text-muted-foreground line-through">₹{m.mrp}</span>}
      </div>
    </Link>
  );
}
