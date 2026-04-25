import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { medicines } from "@/lib/data";
import { Pill, ShieldCheck, AlertTriangle, Truck, ShoppingCart, Minus, Plus, FileText } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/medicines/$id")({
  loader: ({ params }) => {
    const m = medicines.find((x) => x.id === params.id);
    if (!m) throw notFound();
    return m;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — ${loaderData.brand} | CureBasket` },
          { name: "description", content: loaderData.shortDescription },
          { property: "og:title", content: `${loaderData.name} — CureBasket` },
          { property: "og:description", content: loaderData.shortDescription },
        ]
      : [],
  }),
  component: MedicineDetail,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Medicine not found</h1>
        <Link to="/medicines" className="mt-4 inline-block text-primary hover:underline">Back to medicines</Link>
      </div>
    </div>
  ),
});

function MedicineDetail() {
  const m = Route.useLoaderData();
  const [qty, setQty] = useState(1);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">Home</Link> /{" "}
          <Link to="/medicines" className="hover:text-primary">Medicines</Link> /{" "}
          <span className="text-foreground">{m.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <div className="aspect-square rounded-2xl bg-primary-soft/40 flex items-center justify-center border border-border">
              <Pill className="h-32 w-32 text-primary/60" />
            </div>
            <div className="grid grid-cols-4 gap-3 mt-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-lg bg-muted border border-border flex items-center justify-center">
                  <Pill className="h-6 w-6 text-primary/40" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-primary font-medium">{m.brand}</p>
            <h1 className="mt-1 text-3xl font-bold">{m.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{m.unit}</p>

            {m.rxRequired && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent-soft border border-accent/40 px-3 py-1.5 text-xs font-medium text-accent-foreground">
                <FileText className="h-3.5 w-3.5" />
                Prescription required
              </div>
            )}

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-bold">₹{m.price}</span>
              {m.mrp > m.price && (
                <>
                  <span className="text-lg text-muted-foreground line-through">₹{m.mrp}</span>
                  <span className="text-sm font-semibold text-[var(--color-success)]">
                    {Math.round(((m.mrp - m.price) / m.mrp) * 100)}% off
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Inclusive of all taxes</p>

            <p className="mt-6 text-sm leading-relaxed text-foreground/80">{m.description}</p>

            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex items-center rounded-md border border-input">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-10 w-10 flex items-center justify-center hover:bg-muted">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="h-10 w-10 flex items-center justify-center hover:bg-muted">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Link
                to="/cart"
                className="flex-1 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <ShoppingCart className="h-4 w-4" /> Add to cart
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 rounded-md border border-border p-3">
                <ShieldCheck className="h-4 w-4 text-primary" /> 100% Authentic
              </div>
              <div className="flex items-center gap-2 rounded-md border border-border p-3">
                <Truck className="h-4 w-4 text-primary" /> Delivery in 24h
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <Section title="Usage & dosage">
                <p>{m.usage}</p>
              </Section>
              <Section title="Safety warnings" warning>
                <ul className="space-y-1.5">
                  {m.warnings.map((w) => (
                    <li key={w} className="flex gap-2">
                      <AlertTriangle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Section({ title, children, warning }: { title: string; children: React.ReactNode; warning?: boolean }) {
  return (
    <div className={`rounded-xl border ${warning ? "border-accent/40 bg-accent-soft/40" : "border-border bg-card"} p-5`}>
      <h2 className="text-sm font-semibold mb-2">{title}</h2>
      <div className="text-sm text-foreground/80 leading-relaxed">{children}</div>
    </div>
  );
}
