import { motion } from "framer-motion";
import SiteNav from "@/components/SiteNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, HelpCircle, ArrowRight } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav variant="subpage" />
      <header className="pt-28 pb-14 border-b border-border/50">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-3xl">
            <p
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
              data-testid="text-faq-kicker"
            >
              <HelpCircle className="h-4 w-4" />
              Frequently Asked Questions
            </p>
            <h1
              className="mt-6 text-4xl md:text-6xl font-display font-extrabold tracking-tight text-foreground"
              data-testid="text-faq-title"
            >
              Get Clear Answers
            </h1>
            <p className="mt-6 text-lg text-muted-foreground" data-testid="text-faq-intro">
              Below are direct answers to the most common questions about our process and timelines.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/services" className="inline-flex" data-testid="link-faq-back-services">
                <Button variant="outline" className="bg-background/60" data-testid="button-faq-back">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Services
                </Button>
              </a>
              <a href="/#contact" className="inline-flex" data-testid="link-faq-free-analysis">
                <Button className="shadow-lg shadow-primary/25" data-testid="button-faq-cta">
                  Start Free Analysis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <FaqCard
              id="timeline"
              question="How long does it take to see results?"
              keyword="Credit repair timeline"
              answer="Most clients see movement quickly, but the timeline depends on the account type. Many standard charged-off / delinquent accounts resolve in 30–45 days, and some accounts can be deleted in under two weeks."
            />
            <FaqCard
              id="diy"
              question="Can I fix my credit myself?"
              keyword="DIY credit repair vs. professional agency"
              answer="You can, but the process is time-consuming and easy to mishandle. We streamline the workflow, stay compliant, and pursue the fastest legitimate path based on your report details."
            />
            <FaqCard
              id="mortgage"
              question="Will this help me get a mortgage?"
              keyword="Credit score for home buying"
              answer="A stronger profile can improve your approval odds and potentially your interest rate. We focus on removing harmful inaccuracies and strengthening the factors lenders review."
            />
          </div>
        </div>
      </main>

      <footer className="py-12 border-t border-border text-center text-muted-foreground text-sm">
        <p data-testid="text-faq-footer">&copy; 2024 CreditClear Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FaqCard({
  id,
  question,
  keyword,
  answer,
}: {
  id: string;
  question: string;
  keyword: string;
  answer: string;
}) {
  return (
    <Card className="border border-border bg-card/70" data-testid={`card-faq-${id}`}>
      <CardContent className="p-7">
        <h3 className="text-lg font-semibold text-foreground" data-testid={`text-faq-question-${id}`}>
          {question}
        </h3>
        <p className="mt-2 text-sm text-primary/90 font-medium" data-testid={`text-faq-term-${id}`}>
          {keyword}
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed" data-testid={`text-faq-answer-${id}`}>
          {answer}
        </p>
      </CardContent>
    </Card>
  );
}
