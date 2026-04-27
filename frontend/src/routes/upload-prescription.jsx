import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Upload, FileText, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import prescriptionImg from "@/assets/prescription.png";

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
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F9F9]">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary leading-tight">
              Upload Your <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Prescription</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Our licensed pharmacists will verify your prescription within 30 minutes and prepare your order for delivery. We ensure 100% privacy and secure handling of your medical records.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-primary-soft/30 px-4 py-2 rounded-full border border-primary/10">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Secure Upload</span>
              </div>
              <div className="flex items-center gap-2 bg-[var(--color-success-soft)] px-4 py-2 rounded-full border border-[var(--color-success)]/10">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" />
                <span className="text-sm font-medium text-[var(--color-success)]">Verified Pharmacists</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block relative">
            <div className="absolute -inset-10 bg-primary/10 rounded-full blur-3xl opacity-50 animate-pulse"></div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-transparent rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <img 
                src={prescriptionImg} 
                alt="Prescription Illustration" 
                className="relative w-full h-auto max-w-md mx-auto rounded-3xl shadow-2xl border border-white/20 transform hover:-translate-y-2 transition-all duration-700 ease-out"
              />
              <div className="absolute -bottom-6 -right-6 bg-surface p-4 rounded-2xl shadow-xl border border-border flex items-center gap-3 animate-bounce shadow-primary/10">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-bold text-muted-foreground">Verification</div>
                  <div className="text-sm font-extrabold text-primary">Fast & Easy</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault(); setDrag(false);
            const f = e.dataTransfer.files?.[0];
            if (f) setFile(f);
          }}
          className={`mt-10 rounded-3xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
            drag 
              ? "border-primary bg-primary-soft/50 scale-[1.01] shadow-lg" 
              : "border-border bg-surface hover:border-primary/30 hover:bg-surface/50"
          }`}
        >
          {file ? (
            <div className="flex flex-col items-center py-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-success)] text-[var(--color-success-foreground)] shadow-lg shadow-success/20">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h3 className="mt-6 text-xl font-bold">{file.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{(file.size / 1024).toFixed(1)} KB · Ready to submit</p>
              <button 
                onClick={() => setFile(null)} 
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline transition-all"
              >
                Change file
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center py-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-soft text-primary shadow-sm">
                <Upload className="h-9 w-9" />
              </div>
              <h3 className="mt-6 text-lg sm:text-xl font-bold">Drag & drop prescription here</h3>
              <p className="mt-2 text-sm text-muted-foreground">PDF, JPG or PNG formats accepted · Max 10 MB</p>
              <label className="mt-8 inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-primary px-8 text-sm font-bold text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-all active:scale-95">
                Browse files
                <input type="file" className="hidden" accept="image/*,.pdf" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              </label>
            </div>
          )}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row justify-between gap-10">
          <div className="w-full sm:max-w-[460px]">
            <Card emoji="📄" title="What we accept">
              Clear photo or scan of a prescription with doctor's signature, date and your name clearly visible.
            </Card>
          </div>
          <div className="w-full sm:max-w-[460px]">
            <Card emoji="🛡️" title="Your data is secure">
              Prescriptions are encrypted and only viewed by licensed pharmacists for medical verification.
            </Card>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card p-8 shadow-sm">
          <h3 className="text-lg font-bold">Patient details (optional)</h3>
          <p className="text-sm text-muted-foreground mt-1 mb-6">Help us speed up the process with these details.</p>
          
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="Patient Name" placeholder="Full name as on prescription" />
            <Field label="Phone Number" placeholder="+91 98765 43210" />
            <Field label="Doctor's Name" placeholder="e.g. Dr. Rajesh Mehta" />
            <Field label="Special Instructions" placeholder="Any notes for the pharmacist" />
          </div>
          <button 
            className="mt-8 w-full sm:w-auto h-11 rounded-xl bg-primary px-10 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-50 shadow-md hover:shadow-lg transition-all active:scale-95" 
            disabled={!file}
          >
            Submit Prescription
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Card({ emoji, title, children }) {
  return (
    <div className="rounded-2xl border border-primary/10 bg-primary p-6 shadow-md hover:shadow-lg transition-all group">
      <div className="flex items-center gap-4 mb-4">
        <div className="text-4xl flex-shrink-0">{emoji}</div>
        <h4 className="text-xl font-bold text-white tracking-tight">{title}</h4>
      </div>
      <p className="text-base text-white/95 leading-relaxed">{children}</p>
    </div>
  );
}

function Field({ label, placeholder }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-foreground mb-1.5 block">{label}</span>
      <input 
        className="w-full h-11 rounded-xl border border-input bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" 
        placeholder={placeholder} 
      />
    </label>
  );
}
