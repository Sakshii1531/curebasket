import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CheckCircle2, Clock, Package, Truck, Home, FileCheck } from "lucide-react";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Order — CureBasket" },
      { name: "description", content: "Real-time tracking for your medicine order." },
    ],
  }),
  component: TrackPage,
});

const steps = [
  { icon: FileCheck, title: "Prescription verified", time: "Today, 09:42 AM", desc: "Verified by Dr. Anya Rao, R.Ph." },
  { icon: CheckCircle2, title: "Order approved", time: "Today, 09:55 AM", desc: "Your order has been confirmed." },
  { icon: Package, title: "Packed", time: "Today, 11:20 AM", desc: "Sealed and dispatched from Mumbai hub." },
  { icon: Truck, title: "Out for delivery", time: "In progress", desc: "Arriving by 6:00 PM today.", current: true },
  { icon: Home, title: "Delivered", time: "Pending", desc: "Hand over to the recipient.", pending: true },
];

function TrackPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl sm:text-3xl font-bold">Track your order</h1>
        <p className="mt-2 text-sm text-muted-foreground">Order ID: <span className="font-mono text-foreground">CB-2026-04891</span></p>

        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-xs text-muted-foreground">Estimated delivery</p>
              <p className="text-lg font-semibold">Today, by 6:00 PM</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
              <Clock className="h-3.5 w-3.5" /> Out for delivery
            </span>
          </div>

          <ol className="mt-8 relative">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isLast = i === steps.length - 1;
              return (
                <li key={s.title} className="flex gap-4 pb-8 last:pb-0 relative">
                  {!isLast && (
                    <span
                      className={`absolute left-5 top-10 bottom-0 w-px ${s.pending ? "bg-border" : "bg-primary"}`}
                      aria-hidden
                    />
                  )}
                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${
                      s.pending
                        ? "border-border bg-background text-muted-foreground"
                        : s.current
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-primary bg-primary text-primary-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-sm font-semibold ${s.pending ? "text-muted-foreground" : ""}`}>{s.title}</h3>
                      <span className="text-xs text-muted-foreground">{s.time}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <h2 className="text-sm font-semibold">Delivery address</h2>
          <p className="mt-2 text-sm text-foreground/80">
            Aarav Sharma<br />
            12, Marine Drive, Apt 4B<br />
            Mumbai, MH 400020<br />
            +91 98765 43210
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
