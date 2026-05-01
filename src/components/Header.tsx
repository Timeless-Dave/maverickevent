import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import logo from "@/assets/maverick-logo.jpg";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/events", label: "Events" },
  { to: "/services", label: "Plan Event" },
  { to: "/contact", label: "Contact" },
  { to: "/admin", label: "Admin" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" aria-label="Maverick Event — Home" className="flex items-center gap-3 group mr-4 md:mr-6 animate-fade-in shrink-0">
          <img
            src={logo}
            alt="Maverick Event logo"
            loading="eager"
            decoding="async"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            className="h-11 w-11 md:h-14 md:w-14 rounded-full object-cover ring-2 ring-primary/40 shadow-md shadow-primary/20 transition-transform group-hover:scale-105"
          />
          <span className="font-display text-base md:text-xl font-bold gradient-text tracking-tight uppercase hidden sm:inline">
            Maverick Event
          </span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-primary/10 hover:text-primary ${
                location.pathname === link.to
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex shrink-0">
          <ThemeToggle />
          <Button variant="hero" size="default" asChild className="whitespace-nowrap">
            <Link to="/services">Book Event</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-foreground lg:hidden hover:bg-primary/10 transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 pb-4 pt-2 lg:hidden animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                location.pathname === link.to
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 flex items-center gap-3">
            <ThemeToggle />
            <Button variant="hero" size="default" className="flex-1" asChild>
              <Link to="/services" onClick={() => setOpen(false)}>Book Event</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
