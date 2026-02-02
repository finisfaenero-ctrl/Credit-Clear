import { motion } from "framer-motion";
import { Link } from "wouter";
import SiteNav from "@/components/SiteNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  ClipboardCheck,
  TrendingUp,
  Scale,
  ShieldAlert,
  Sparkles,
  Gavel,
  Eye,
  BadgeDollarSign,
} from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const services = [
  {
    id: "analysis",
    title: "Credit Report Analysis & Audit",
    keywords: "Dispute credit report errors, fix credit mistakes.",
    description:
      "We perform a deep dive into your reports from all three bureaus to identify inaccuracies.",
    icon: ClipboardCheck,
    tint: "from-blue-500/15 to-transparent",
    border: "border-blue-500/30",
  },
  {
    id: "building",
    title: "Strategic Credit Building",
    keywords: "How to build credit, credit score optimization.",
    description:
      "Tailored advice on the best accounts to open and how to manage your credit utilization.",
    icon: TrendingUp,
    tint: "from-indigo-500/15 to-transparent",
    border: "border-indigo-500/30",
  },
  {
    id: "dti",
    title: "Debt-to-Income Ratio Consulting",
    keywords: "Lower debt-to-income ratio, managing credit card debt.",
    description:
      "Practical plans to restructure your debt to make you more attractive to lenders.",
    icon: Scale,
    tint: "from-sky-500/15 to-transparent",
    border: "border-sky-500/30",
  },
  {
    id: "id-theft",
    title: "Identity Theft Recovery",
    keywords: "Identity theft credit repair, fraudulent account removal.",
    description:
      "Swift action to remove accounts opened in your name without permission.",
    icon: ShieldAlert,
    tint: "from-cyan-500/15 to-transparent",
    border: "border-cyan-500/30",
  },
];

const whyChoose = [
  {
    id: "legal",
    feature: "Legal Expertise",
    benefit: "We follow the Fair Credit Reporting Act (FCRA).",
    icon: Gavel,
  },
  {
    id: "tracking",
    feature: "Real-Time Tracking",
    benefit: "Monitor your progress through our secure portal.",
    icon: Eye,
  },
  {
    id: "fees",
    feature: "No Hidden Fees",
    benefit: "Transparent pricing for all credit repair stages.",
    icon: BadgeDollarSign,
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav variant="subpage" />
      <header className="relative pt-28 pb-14 md:pt-32 md:pb-16 border-b border-border/50 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-[-120px] h-[520px] w-[520px] rounded-full bg-primary/18 blur-[110px]" />
          <div className="absolute -bottom-28 left-[-180px] h-[520px] w-[520px] rounded-full bg-blue-500/10 blur-[110px]" />
        </div>

        <div className="container mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeIn}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
              data-testid="text-services-kicker"
            >
              <Sparkles className="h-4 w-4" />
              Trusted Credit Boosting Services
            </motion.p>

            <motion.h1
              variants={fadeIn}
              className="mt-6 text-4xl md:text-6xl font-display font-extrabold tracking-tight text-foreground"
              data-testid="text-services-title"
            >
              Transform Your Financial Future
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed"
              data-testid="text-services-intro"
            >
              A better credit score isn’t just a number—it’s the key to lower interest
              rates and financial freedom.
              <br />
              We help you remove obstacles, build momentum, and stay compliant every step
              of the way.
            </motion.p>

            <motion.div variants={fadeIn} className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="/#contact" className="inline-flex" data-testid="link-services-free-analysis">
                <Button
                  size="lg"
                  className="h-12 px-7 shadow-lg shadow-primary/25"
                  data-testid="button-services-cta"
                >
                  Get a Free Analysis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <Link href="/faq" className="inline-flex" data-testid="link-services-view-faq">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 bg-background/60 backdrop-blur"
                  data-testid="button-services-secondary"
                >
                  View FAQs
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </header>

      <main className="py-16 md:py-20">
        <section className="container mx-auto px-6">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
            <div>
              <h2
                className="text-2xl md:text-4xl font-display font-bold tracking-tight"
                data-testid="text-core-services-title"
              >
                Our Core Services
              </h2>
              <p
                className="mt-3 text-muted-foreground max-w-2xl"
                data-testid="text-core-services-subtitle"
              >
                Practical, compliant strategies designed to remove inaccuracies and
                strengthen the profile lenders evaluate.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Card
                  key={s.id}
                  className={`relative overflow-hidden border ${s.border} bg-card/70 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
                  data-testid={`card-service-${s.id}`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${s.tint} opacity-70`}
                    aria-hidden="true"
                  />
                  <CardContent className="relative p-7">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <div
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${s.border} bg-background/70`}
                        >
                          <Icon className="h-5 w-5 text-foreground" strokeWidth={2} />
                        </div>
                        <h3
                          className="mt-5 text-xl font-display font-bold text-foreground"
                          data-testid={`text-service-title-${s.id}`}
                        >
                          {s.title}
                        </h3>
                        <p
                          className="mt-2 text-sm text-primary/90 font-medium"
                          data-testid={`text-service-terms-${s.id}`}
                        >
                          {s.keywords}
                        </p>
                        <p
                          className="mt-3 text-muted-foreground leading-relaxed"
                          data-testid={`text-service-description-${s.id}`}
                        >
                          {s.description}
                        </p>
                      </div>
                      <div className="hidden sm:block">
                        <ArrowRight className="h-5 w-5 text-muted-foreground" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="container mx-auto px-6 mt-16 md:mt-20">
          <div className="rounded-3xl border border-border bg-secondary/30 p-8 md:p-10 overflow-hidden relative">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-[-140px] left-[40%] h-[420px] w-[420px] rounded-full bg-primary/12 blur-[120px]" />
            </div>

            <div className="relative">
              <h2
                className="text-2xl md:text-4xl font-display font-bold tracking-tight"
                data-testid="text-why-choose-title"
              >
                Why Choose Our Agency?
              </h2>

              <div className="mt-8 overflow-x-auto">
                <div className="min-w-[720px] grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border bg-background/60 px-5 py-4 text-sm font-medium text-muted-foreground">
                    Feature
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 px-5 py-4 text-sm font-medium text-muted-foreground">
                    Benefit to You
                  </div>

                  {whyChoose.map((row) => {
                    const Icon = row.icon;
                    return (
                      <div key={row.id} className="contents">
                        <div
                          className="rounded-xl border border-border bg-background/70 px-5 py-4"
                          data-testid={`row-feature-${row.id}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                              <Icon className="h-4 w-4 text-primary" />
                            </div>
                            <div className="font-semibold text-foreground">
                              {row.feature}
                            </div>
                          </div>
                        </div>
                        <div
                          className="rounded-xl border border-border bg-background/70 px-5 py-4 text-muted-foreground"
                          data-testid={`row-benefit-${row.id}`}
                        >
                          {row.benefit}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6 mt-16 md:mt-20">
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <div>
              <h2
                className="text-2xl md:text-4xl font-display font-bold tracking-tight"
                data-testid="text-services-faq-title"
              >
                Frequently Asked Questions
              </h2>
              <p
                className="mt-3 text-muted-foreground max-w-2xl"
                data-testid="text-services-faq-subtitle"
              >
                Straight answers to the questions we hear most.
              </p>
            </div>
            <Link
              href="/faq"
              className="inline-flex"
              data-testid="link-services-faq"
            >
              <Button
                variant="outline"
                className="bg-background/60 backdrop-blur"
                data-testid="button-services-faq-link"
              >
                Go to FAQ Page
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Card className="border border-border bg-card/70" data-testid="card-faq-preview-1">
              <CardContent className="p-7">
                <h3 className="font-semibold text-foreground" data-testid="text-faq-q-1">
                  How long does it take to see results?
                </h3>
                <p className="mt-2 text-sm text-muted-foreground" data-testid="text-faq-term-1">
                  Credit repair timeline
                </p>
              </CardContent>
            </Card>
            <Card className="border border-border bg-card/70" data-testid="card-faq-preview-2">
              <CardContent className="p-7">
                <h3 className="font-semibold text-foreground" data-testid="text-faq-q-2">
                  Can I fix my credit myself?
                </h3>
                <p className="mt-2 text-sm text-muted-foreground" data-testid="text-faq-term-2">
                  DIY credit repair vs. professional agency
                </p>
              </CardContent>
            </Card>
            <Card className="border border-border bg-card/70" data-testid="card-faq-preview-3">
              <CardContent className="p-7">
                <h3 className="font-semibold text-foreground" data-testid="text-faq-q-3">
                  Will this help me get a mortgage?
                </h3>
                <p className="mt-2 text-sm text-muted-foreground" data-testid="text-faq-term-3">
                  Credit score for home buying
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border text-center text-muted-foreground text-sm">
        <p data-testid="text-services-footer">&copy; 2024 CreditClear Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}
