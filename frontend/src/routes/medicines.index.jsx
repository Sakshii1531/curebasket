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
    <div className="min-h-screen flex flex-col bg-[#F0F9F9]">
      <Header />
      <div className="flex flex-1">
        {/* Admin-style Sidebar */}
        <aside className="hidden lg:block w-[320px] shrink-0 bg-primary border-r border-primary/20">
          <div className="sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto p-10 text-white custom-scrollbar">
            <div className="flex items-center gap-4 mb-14">
              <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center">
                <SlidersHorizontal className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Filters</h2>
            </div>
            <div className="space-y-14">
              {Object.entries(filters).map(([group, opts]) => (
                <div key={group}>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 mb-8">{group}</h3>
                  <ul className="space-y-5">
                    {opts.map((o) => (
                      <li key={o}>
                        <label className="flex items-center gap-4 text-base cursor-pointer hover:text-white transition-colors group/item">
                          <div className="relative flex items-center justify-center">
                            <input type="checkbox" className="peer h-6 w-6 appearance-none rounded-lg border border-white/30 bg-white/10 checked:bg-white checked:border-white transition-all cursor-pointer" />
                            <div className="pointer-events-none absolute text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            </div>
                          </div>
                          <span className="text-white/90 group-hover/item:text-white transition-colors">{o}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 mb-8">Price Range</h3>
                <input type="range" className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white" min={0} max={500} defaultValue={300} />
                <div className="flex justify-between text-sm text-white/50 mt-4">
                  <span>₹0</span><span>₹500+</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 p-8 sm:p-12 overflow-x-hidden">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-20 flex flex-col items-center text-center">
              <nav className="text-xs text-muted-foreground mb-4">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link> / <span className="text-foreground">Medicines</span>
              </nav>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">All medicines</h1>
              <p className="mt-4 text-xl font-bold text-[#004D4D]">{medicines.length * 312} products available in our inventory</p>
            </div>

            <div className="flex items-center justify-between mb-10 pb-6 border-b border-border">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="hidden sm:inline">Showing all {medicines.length} results</span>
                <div className="flex gap-1">
                  {["A-Z", "Top rated", "Popular"].map(f => (
                    <button key={f} className="px-3 py-1 rounded-full border border-border hover:border-primary transition-colors">{f}</button>
                  ))}
                </div>
              </div>
              <select className="bg-transparent text-sm font-semibold focus:outline-none cursor-pointer">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {medicines.map((m) => (
                <Link
                  key={m.id}
                  to="/medicines/$id"
                  params={{ id: m.id }}
                  className="group flex flex-col transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative aspect-square rounded-[2rem] bg-white/40 backdrop-blur-sm border border-white/60 flex items-center justify-center mb-6 overflow-hidden shadow-sm group-hover:shadow-2xl group-hover:shadow-primary/5 transition-all duration-500">
                    <Pill className="h-16 w-16 text-primary/40" />
                    {m.tag && (
                      <span className="absolute top-5 left-5 rounded-xl bg-accent/90 backdrop-blur-sm px-4 py-1.5 text-[10px] font-bold tracking-wider text-accent-foreground uppercase">
                        {m.tag}
                      </span>
                    )}
                    {m.rxRequired && (
                      <span className="absolute top-5 right-5 rounded-xl bg-white/80 backdrop-blur-sm border border-white/50 px-3 py-1 text-[10px] font-bold text-slate-500">
                        Rx
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">{m.brand}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug line-clamp-2 text-slate-800 group-hover:text-primary transition-colors">{m.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground/50">{m.unit}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-slate-900">₹{m.price}</span>
                      {m.mrp > m.price && <span className="text-sm text-muted-foreground/40 line-through">₹{m.mrp}</span>}
                    </div>
                    <span className={`text-[10px] font-bold tracking-wide uppercase ${m.inStock ? "text-[var(--color-success)]" : "text-destructive"}`}>
                      {m.inStock ? "In stock" : "Out of stock"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
