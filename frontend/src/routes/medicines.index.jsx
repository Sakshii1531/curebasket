import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { medicines } from "@/lib/data";
import { Pill, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/medicines/")({
  head: () => ({
    meta: [
      { title: "Medicines — CureBasket" },
      { name: "description", content: "Browse OTC, prescription medicines, wellness and personal care products." },
      { property: "og:title", content: "All Medicines — CureBasket" },
      { property: "og:description", content: "Browse our full range of medicines and health products." },
    ],
  }),
  component: MedicinesPage,
});

const filters = {
  Category: ["OTC", "Prescription", "Wellness", "Personal Care", "Devices"],
  Brand: ["Cipla", "GSK", "Cadila", "Alembic", "USV", "Reckitt", "Torrent"],
  Usage: ["Pain relief", "Fever", "Antibiotic", "Vitamins", "Cardiac", "Decongestant"],
};

function MedicinesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <nav className="text-xs text-muted-foreground mb-2">
            <Link to="/" className="hover:text-primary">Home</Link> / <span className="text-foreground">Medicines</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold">All medicines</h1>
          <p className="mt-1 text-sm text-muted-foreground">{medicines.length * 312} products available</p>
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          {/* Sidebar filters */}
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                <h2 className="font-semibold text-sm">Filters</h2>
              </div>
              <div className="space-y-6">
                {Object.entries(filters).map(([group, opts]) => (
                  <div key={group}>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">{group}</h3>
                    <ul className="space-y-2">
                      {opts.map((o) => (
                        <li key={o}>
                          <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary">
                            <input type="checkbox" className="h-4 w-4 rounded border-input accent-[var(--color-primary)]" />
                            {o}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Price</h3>
                  <input type="range" className="w-full accent-[var(--color-primary)]" min={0} max={500} defaultValue={300} />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>₹0</span><span>₹500+</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">Showing {medicines.length} of {medicines.length * 312}</p>
              <select className="h-9 rounded-md border border-input bg-background px-3 text-sm">
                <option>Relevance</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {medicines.map((m) => (
                <Link
                  key={m.id}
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
                      <span className="absolute top-2 right-2 rounded-md bg-background border border-border px-2 py-0.5 text-[10px] font-medium">
                        Rx
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{m.brand}</p>
                  <h3 className="mt-0.5 text-sm font-semibold leading-snug line-clamp-2 group-hover:text-primary">{m.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{m.unit}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold">₹{m.price}</span>
                      {m.mrp > m.price && <span className="text-xs text-muted-foreground line-through">₹{m.mrp}</span>}
                    </div>
                    <span className={`text-[10px] font-medium ${m.inStock ? "text-[var(--color-success)]" : "text-destructive"}`}>
                      {m.inStock ? "In stock" : "Out of stock"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
