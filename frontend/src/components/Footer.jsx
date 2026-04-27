import { Link } from "@tanstack/react-router";
import logo from "../assets/logo1.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center">
              <img src={logo} alt="CureBasket" className="h-12 w-auto" />
            </div>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-sm">
              Verified pharmacy delivering authentic medicines and wellness products to your doorstep.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 text-slate-900">Shop</h4>
            <ul className="space-y-4 text-lg text-muted-foreground">
              <li><Link to="/medicines" className="hover:text-primary transition-colors">Medicines</Link></li>
              <li><Link to="/medicines" className="hover:text-primary transition-colors">Wellness</Link></li>
              <li><Link to="/medicines" className="hover:text-primary transition-colors">Personal Care</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 text-slate-900">Services</h4>
            <ul className="space-y-4 text-lg text-muted-foreground">
              <li><Link to="/upload-prescription" className="hover:text-primary transition-colors">Upload Prescription</Link></li>
              <li><Link to="/track" className="hover:text-primary transition-colors">Track Order</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">My Account</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 text-slate-900">Company</h4>
            <ul className="space-y-4 text-lg text-muted-foreground">
              <li><a className="hover:text-primary transition-colors" href="#">About</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Privacy</a></li>
              <li><Link to="/admin" className="hover:text-primary transition-colors">Admin Panel</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6 text-base text-muted-foreground">
          <p>© 2026 CureBasket. Licensed pharmacy. DL No. 20B-12345.</p>
          <div className="flex items-center gap-3">
            <span>Authentic medicines</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>Secure payments</span>
            <span className="h-1 w-1 rounded-full bg-border" />
            <span>Verified pharmacists</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
