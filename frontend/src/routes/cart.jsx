import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { medicines } from "@/lib/data";
import { Pill, Trash2, Minus, Plus, ShieldCheck, CreditCard, Upload, FileText } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart & Checkout — CureBasket" },
      { name: "description", content: "Review your order, upload prescription if required, and check out securely." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const [items, setItems] = useState(
    medicines.slice(0, 2).map((m) => ({ ...m, qty: 1 }))
  );

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal > 500 ? 0 : 49;
  const total = subtotal + delivery;
  const needsRx = items.some((i) => i.rxRequired);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Your cart</h1>
        <p className="mt-1 text-sm text-muted-foreground">{items.length} items in cart</p>

        <div className="mt-8 grid lg:grid-cols-[1fr_380px] gap-8">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 rounded-xl border border-border bg-card p-4">
                <div className="h-24 w-24 shrink-0 rounded-lg bg-primary-soft/40 flex items-center justify-center">
                  <Pill className="h-10 w-10 text-primary/60" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">{item.brand}</p>
                  <h3 className="text-sm font-semibold">{item.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.unit}</p>
                  {item.rxRequired && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded bg-accent-soft border border-accent/40 px-1.5 py-0.5 text-[10px] font-medium text-accent-foreground">
                      <FileText className="h-3 w-3" /> Rx required
                    </span>
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-md border border-input">
                      <button
                        onClick={() => setItems(items.map((i) => i.id === item.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i))}
                        className="h-8 w-8 flex items-center justify-center hover:bg-muted"
                      ><Minus className="h-3.5 w-3.5" /></button>
                      <span className="w-8 text-center text-xs font-semibold">{item.qty}</span>
                      <button
                        onClick={() => setItems(items.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i))}
                        className="h-8 w-8 flex items-center justify-center hover:bg-muted"
                      ><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold">₹{item.price * item.qty}</span>
                      <button
                        onClick={() => setItems(items.filter((i) => i.id !== item.id))}
                        className="h-8 w-8 flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"
                      ><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {needsRx && (
              <div className="rounded-xl border border-accent/40 bg-accent-soft/30 p-5">
                <div className="flex items-start gap-3">
                  <Upload className="h-5 w-5 text-accent-foreground mt-0.5" />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold">Prescription required</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Some items in your cart need a valid prescription. Upload now to avoid delays.
                    </p>
                    <Link to="/upload-prescription" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                      Upload prescription →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold mb-3">Payment method</h3>
              <div className="space-y-2">
                {["Credit / Debit Card", "UPI", "Net Banking", "Cash on Delivery"].map((p, i) => (
                  <label key={p} className="flex items-center gap-3 rounded-md border border-input p-3 cursor-pointer hover:border-primary">
                    <input type="radio" name="pay" defaultChecked={i === 0} className="accent-[var(--color-primary)]" />
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{p}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="font-semibold">Order summary</h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>₹{subtotal}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd>{delivery === 0 ? "Free" : `₹${delivery}`}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd>Included</dd></div>
                <div className="border-t border-border pt-3 flex justify-between text-base font-bold">
                  <dt>Total</dt><dd>₹{total}</dd>
                </div>
              </dl>
              <button className="mt-5 w-full h-11 rounded-md bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                Place order
              </button>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Secure 256-bit encrypted checkout
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
