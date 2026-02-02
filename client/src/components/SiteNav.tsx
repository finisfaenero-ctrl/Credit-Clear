import { useState } from "react";
import { Link } from "wouter";
import { ShieldCheck, ChevronDown, Menu, X } from "lucide-react";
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileEducationOpen, setMobileEducationOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileEducationOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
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
            className="hidden md:inline-flex ml-4 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Home
          </Link>
        </div>

        {/* Desktop Navigation */}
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

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 top-16 bg-background z-40"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col p-6 space-y-4">
            <Link
              href="/"
              className="text-lg font-medium text-foreground py-2 border-b border-border"
              data-testid="link-mobile-home"
              onClick={closeMobileMenu}
            >
              Home
            </Link>
            
            <Link
              href="/services"
              className="text-lg font-medium text-foreground py-2 border-b border-border"
              data-testid="link-mobile-services"
              onClick={closeMobileMenu}
            >
              Services
            </Link>

            {/* Mobile Educational Resources */}
            <div className="border-b border-border">
              <button
                onClick={() => setMobileEducationOpen(!mobileEducationOpen)}
                className="flex items-center justify-between w-full text-lg font-medium text-foreground py-2"
                data-testid="button-mobile-educational"
              >
                Educational Resources
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileEducationOpen ? "rotate-180" : ""}`} />
              </button>
              
              {mobileEducationOpen && (
                <div className="pl-4 pb-2 space-y-2">
                  {educationalResources.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2 text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-mobile-${item.href.slice(1)}`}
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/faq"
              className="text-lg font-medium text-foreground py-2 border-b border-border"
              data-testid="link-mobile-faq"
              onClick={closeMobileMenu}
            >
              FAQ
            </Link>

            <a
              href="tel:+15551234567"
              className="text-lg font-medium text-foreground py-2 border-b border-border"
              data-testid="link-mobile-phone"
            >
              (555) 123-4567
            </a>

            <div className="pt-4">
              {variant === "home" ? (
                <a href="#contact" className="block" data-testid="link-mobile-cta" onClick={closeMobileMenu}>
                  <Button className="w-full h-12 text-lg" data-testid="button-mobile-cta">
                    Get Started
                  </Button>
                </a>
              ) : (
                <a href="/#contact" className="block" data-testid="link-mobile-cta" onClick={closeMobileMenu}>
                  <Button className="w-full h-12 text-lg" data-testid="button-mobile-cta">
                    Get Started
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
