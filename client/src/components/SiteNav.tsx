import { useState } from "react";
import { Link } from "wouter";
import { ShieldCheck, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

type SiteNavProps = {
  variant?: "home" | "subpage";
};

const educationalResources = [
  { href: "/roadmap", label: "Homebuyer's Roadmap" },
  { href: "/credit-report-walkthrough", label: "Credit Report Walkthrough" },
  { href: "/dispute-checklist", label: "Dispute Checklist" },
  { href: "/glossary", label: "Glossary & Rights" },
];

export default function SiteNav({ variant = "subpage" }: SiteNavProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2" data-testid="link-nav-home">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">CreditClear</span>
          </Link>

          <Link
            href="/"
            data-testid="link-nav-home-tab"
            className="hidden md:inline-flex text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Home
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/services"
            data-testid="link-nav-services"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Services
          </Link>
          
          {/* Educational Resources Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="button-educational-resources"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
            >
              Educational Resources
              <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>
            
            {dropdownOpen && (
              <div 
                className="absolute top-full left-0 mt-2 w-56 bg-background border border-border rounded-lg shadow-lg py-2 z-50"
                data-testid="dropdown-menu-educational"
                role="menu"
              >
                {educationalResources.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                    data-testid={`link-nav-${item.href.slice(1)}`}
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/faq"
            data-testid="link-nav-faq"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            FAQ
          </Link>
          <a
            href="tel:+15551234567"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-nav-phone"
          >
            (555) 123-4567
          </a>

          {variant === "home" ? (
            <a href="#contact" className="inline-flex" data-testid="link-nav-get-started">
              <Button variant="default" size="sm" data-testid="nav-cta">
                Get Started
              </Button>
            </a>
          ) : (
            <a href="/#contact" className="inline-flex" data-testid="link-nav-get-started">
              <Button variant="default" size="sm" data-testid="nav-cta">
                Get Started
              </Button>
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}
