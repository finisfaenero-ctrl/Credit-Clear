import { Link } from "wouter";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

type SiteNavProps = {
  variant?: "home" | "subpage";
};

export default function SiteNav({ variant = "subpage" }: SiteNavProps) {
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
          <Link
            href="/roadmap"
            data-testid="link-nav-roadmap"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Homebuyer's Roadmap
          </Link>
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
