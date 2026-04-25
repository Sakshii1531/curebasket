import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Upload, FileText, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/upload-prescription")({
  head: () => ({
    meta: [
      { title: "Upload Prescription — CureBasket" },
      { name: "description", content: "Upload your doctor's prescription securely. PDF or image accepted." },
    ],
  }),
  component: UploadPage,
});

function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [drag, setDrag] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl sm:text-3xl font-bold">Upload your prescription</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Our licensed pharmacists will verify your prescription within 30 minutes and prepare your order.
        </p>

        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault(); setDrag(false);
            const f = e.dataTransfer.files?.[0];
            if (f) setFile(f);
          }}
          className={`mt-8 rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
            drag ? "border-primary bg-primary-soft/40" : "border-border bg-surface"
          }`}
        >
          {file ? (
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-success)] text-[var(--color-success-foreground)]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-semibold">{file.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB · uploaded</p>
              <button onClick={() => setFile(null)} className="mt-4 text-xs font-medium text-primary hover:underline">Replace file</button>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary">
                <Upload className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-semibold">Drag & drop prescription here</h3>
              <p className="mt-1 text-sm text-muted-foreground">PDF, JPG or PNG · Max 10 MB</p>
              <label className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                Browse files
                <input type="file" className="hidden" accept="image/*,.pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              </label>
            </div>
          )}
        </div>

        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          <Card icon={FileText} title="What we accept">
            Clear photo or scan of a prescription with doctor's signature, date and your name.
          </Card>
          <Card icon={ShieldCheck} title="Your data is safe">
            Prescriptions are encrypted and only viewed by licensed pharmacists.
          </Card>
        </div>

        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-sm">Patient details (optional)</h3>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <Field label="Patient name" placeholder="As on prescription" />
            <Field label="Phone number" placeholder="+91 98765 43210" />
            <Field label="Doctor's name" placeholder="Dr. Mehta" />
            <Field label="Notes" placeholder="Anything we should know" />
          </div>
          <button className="mt-6 w-full sm:w-auto h-11 rounded-md bg-primary px-8 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50" disabled={!file}>
            Submit for verification
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Card({ icon: Icon, title, children }: { icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <h4 className="mt-3 text-sm font-semibold">{title}</h4>
      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{children}</p>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <input className="mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder={placeholder} />
    </label>
  );
}
