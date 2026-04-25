import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span className="font-bold">CureBasket</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              Verified pharmacy delivering authentic medicines and wellness products to your doorstep.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/medicines" className="hover:text-primary">Medicines</Link></li>
              <li><Link to="/medicines" className="hover:text-primary">Wellness</Link></li>
              <li><Link to="/medicines" className="hover:text-primary">Personal Care</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/upload-prescription" className="hover:text-primary">Upload Prescription</Link></li>
              <li><Link to="/track" className="hover:text-primary">Track Order</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary">My Account</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a className="hover:text-primary" href="#">About</a></li>
              <li><a className="hover:text-primary" href="#">Privacy</a></li>
              <li><Link to="/admin" className="hover:text-primary">Admin Panel</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© 2026 CureBasket. Licensed pharmacy. DL No. 20B-12345.</p>
          <p>Authentic medicines · Secure payments · Verified pharmacists</p>
        </div>
      </div>
    </footer>
  );
}
