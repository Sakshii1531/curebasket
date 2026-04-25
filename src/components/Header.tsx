import { Link } from "@tanstack/react-router";
import { Search, ShoppingCart, User, Menu, ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Cure<span className="text-primary">Basket</span>
          </span>
        </Link>

        <div className="hidden md:flex flex-1 max-w-xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search medicines, brands, health products…"
              className="w-full h-10 rounded-md border border-input bg-surface pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link to="/medicines" className="text-foreground/80 hover:text-primary transition-colors" activeProps={{ className: "text-primary" }}>
            Medicines
          </Link>
          <Link to="/upload-prescription" className="text-foreground/80 hover:text-primary transition-colors" activeProps={{ className: "text-primary" }}>
            Upload Rx
          </Link>
          <Link to="/track" className="text-foreground/80 hover:text-primary transition-colors" activeProps={{ className: "text-primary" }}>
            Track Order
          </Link>
        </nav>

        <div className="flex items-center gap-2 ml-auto">
          <Link to="/cart" className="relative inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted transition-colors" aria-label="Cart">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-foreground">
              2
            </span>
          </Link>
          <Link to="/dashboard" className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-md border border-input bg-background px-3 text-sm font-medium hover:bg-muted transition-colors">
            <User className="h-4 w-4" />
            Account
          </Link>
          <button className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted" aria-label="Menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
