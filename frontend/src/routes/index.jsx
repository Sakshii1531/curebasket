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
import homePageImg from "../assets/home-page.png";
import card1Img from "../assets/card-1.png";
import prescriptionImg from "../assets/prescription.png";
import wellnessImg from "../assets/wellness.png";
import deviceImg from "../assets/device.png";
import personalCareImg from "../assets/personal-care.png";
import diabetesImg from "../assets/diabetes.png";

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

const categoryIcons = {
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
    <div className="min-h-screen flex flex-col bg-[#F0F9F9]">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-gradient-to-b from-primary-soft/60 to-[#F0F9F9] min-h-[calc(100vh-6rem)] flex items-center">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-2 gap-10 items-center w-full">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-background border border-primary/30 px-3 py-1 text-xs font-medium text-primary">
                <ShieldCheck className="h-3.5 w-3.5" /> Licensed & Verified Pharmacy
              </span>
              <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
                Healthcare, <br className="hidden sm:block" />
                delivered with <span className="text-primary">care</span>.
              </h1>
              <p className="mt-7 text-lg sm:text-xl text-muted-foreground max-w-xl leading-snug">
                Search 50,000+ authentic medicines, upload your prescription, and get verified delivery — usually within 24 hours.
              </p>

              <div className="mt-8 flex items-center p-1 rounded-xl border border-border bg-background shadow-card max-w-xl focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all">
                <div className="relative flex-1 flex items-center">
                  <Search className="absolute left-4 h-4 w-4 text-muted-foreground" />
                  <input
                    placeholder="Search for medicines, brands…"
                    className="w-full h-10 bg-transparent pl-10 pr-4 text-sm placeholder:text-muted-foreground/60 focus:outline-none"
                    suppressHydrationWarning
                  />
                </div>
                <Link
                  to="/medicines"
                  className="h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-sm active:scale-95"
                >
                  Search <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <Link
                to="/upload-prescription"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#004D4D] hover:underline"
              >
                <Upload className="h-4 w-4" /> Have a prescription? Upload it →
              </Link>

              <div className="mt-12 grid grid-cols-3 gap-4 max-w-lg">
                {[
                  { n: "50K+", l: "Medicines" },
                  { n: "1.2M", l: "Customers" },
                  { n: "4.8★", l: "Rated" },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl border border-border bg-background p-4 shadow-sm hover:shadow-md transition-shadow text-center">
                    <div className="text-2xl font-bold text-primary">{s.n}</div>
                    <div className="text-xs text-muted-foreground mt-1 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

              <div className="relative hidden lg:block">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-3xl" />
                <img 
                  src={homePageImg} 
                  alt="Healthcare" 
                  className="relative rounded-2xl shadow-card w-full h-auto object-cover border border-border aspect-[4/3]"
                />
              </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">Shop by category</h2>
            <p className="mt-4 text-xl font-bold text-[#004D4D]">Browse our curated healthcare ranges.</p>
          </div>
          <div className="flex overflow-x-auto gap-x-20 mt-4 pt-32 pb-12 snap-x snap-mandatory no-scrollbar">
            {categories.map((c) => {
              const categoryImg = {
                otc: card1Img,
                rx: prescriptionImg,
                wellness: wellnessImg,
                devices: deviceImg,
                personal: personalCareImg,
                diabetes: diabetesImg,
              }[c.id] ?? card1Img;

              return (
                <Link
                  key={c.id}
                  to="/medicines"
                  className="group relative rounded-xl p-5 transition-all overflow-visible border-none shadow-none hover:shadow-none flex-none w-60 snap-center"
                >
                  <div className="flex items-center justify-center transition-all absolute -top-28 left-1/2 -translate-x-1/2 w-52 h-52 z-10 lg:w-56 lg:h-56">
                    <img 
                      src={categoryImg} 
                      alt={c.name} 
                      className="h-full w-full object-contain drop-shadow-xl transition-transform duration-500" 
                    />
                  </div>
                  
                    <div className="pt-16 text-center">
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {c.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-600">{c.count} products</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured */}
        <section className="bg-[#F0F9F9] border-y border-border">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
              <div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">Featured medicines</h2>
                <p className="mt-4 text-xl font-bold text-[#004D4D]">Trusted brands at fair prices.</p>
              </div>
              <Link to="/medicines" className="h-11 inline-flex items-center justify-center rounded-xl bg-primary px-8 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-md active:scale-95">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {featured.map((m) => (
                <ProductCard key={m.id} m={m} />
              ))}
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-14">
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

function ProductCard({ m }) {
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
