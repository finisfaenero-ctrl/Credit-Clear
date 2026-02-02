import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  BookOpen, 
  Scale, 
  Shield,
  Search,
  ChevronDown,
  ChevronUp,
  Gavel,
  FileText,
  Users
} from "lucide-react";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const glossaryTerms = [
  { term: "Annual Credit Report", definition: "A free credit report you're entitled to once per year from each of the three major credit bureaus through AnnualCreditReport.com." },
  { term: "Authorized User", definition: "A person who is allowed to use someone else's credit card account but is not legally responsible for paying the debt." },
  { term: "Charge-Off", definition: "A declaration by a creditor that an amount of debt is unlikely to be collected. This typically happens after 180 days of non-payment." },
  { term: "Collection Account", definition: "A debt that has been sold or transferred to a collection agency after the original creditor gave up on collecting it." },
  { term: "Credit Bureau", definition: "A company that collects and maintains consumer credit information, then sells it to lenders. The three major bureaus are Experian, Equifax, and TransUnion." },
  { term: "Credit Inquiry", definition: "A record of when someone checks your credit. Hard inquiries (from applying for credit) can affect your score; soft inquiries don't." },
  { term: "Credit Limit", definition: "The maximum amount of credit a lender extends to a borrower on a revolving credit account." },
  { term: "Credit Report", definition: "A detailed record of your credit history, including personal information, credit accounts, inquiries, and public records." },
  { term: "Credit Score", definition: "A number (typically 300-850) that represents your creditworthiness based on your credit history. Higher is better." },
  { term: "Credit Utilization", definition: "The percentage of available credit you're using. Calculated by dividing current balance by credit limit. Keep below 30% for best results." },
  { term: "Debt-to-Income Ratio (DTI)", definition: "The percentage of your gross monthly income that goes toward paying debts. Lenders prefer 43% or lower." },
  { term: "Default", definition: "Failure to meet the legal obligations of a loan, typically by missing payments for an extended period." },
  { term: "Delinquent", definition: "An account that is past due. Typically reported after 30, 60, 90, or 120+ days late." },
  { term: "Dispute", definition: "A formal request to a credit bureau to investigate and correct inaccurate information on your credit report." },
  { term: "FICO Score", definition: "The most widely used credit scoring model, created by Fair Isaac Corporation. Ranges from 300 to 850." },
  { term: "Foreclosure", definition: "A legal process where a lender takes possession of property after the borrower fails to make mortgage payments." },
  { term: "Furnisher", definition: "A company that provides information to credit bureaus about your accounts, such as banks, credit card companies, or collection agencies." },
  { term: "Hard Inquiry", definition: "A credit check that occurs when you apply for credit. Can lower your score slightly and stays on your report for 2 years." },
  { term: "Installment Loan", definition: "A loan that is repaid over time with a set number of scheduled payments, like auto loans or mortgages." },
  { term: "Late Payment", definition: "A payment made after the due date. Reported to credit bureaus after 30 days late and can significantly hurt your score." },
  { term: "Mixed File", definition: "When information from one person's credit file appears on another person's report, often due to similar names or SSNs." },
  { term: "Payment History", definition: "A record of your on-time and late payments. This is the most important factor in your credit score (35%)." },
  { term: "Public Record", definition: "Information obtained from court records, including bankruptcies. Judgments and tax liens are no longer reported." },
  { term: "Repossession", definition: "When a lender takes back property (usually a vehicle) due to non-payment of the loan." },
  { term: "Revolving Credit", definition: "A credit account that allows you to borrow up to a certain limit and carry a balance, like credit cards." },
  { term: "Soft Inquiry", definition: "A credit check that doesn't affect your score, such as checking your own credit or pre-approval offers." },
  { term: "Trade Line", definition: "Another name for a credit account on your credit report." },
  { term: "VantageScore", definition: "A credit scoring model created by the three major credit bureaus as an alternative to FICO. Also ranges 300-850." }
];

const fcraRights = [
  {
    title: "Right to Access Your Credit Report",
    description: "You can request a free copy of your credit report from each bureau once every 12 months through AnnualCreditReport.com."
  },
  {
    title: "Right to Know Who Accessed Your Report",
    description: "Your credit report must show everyone who has requested it in the past two years (one year for employment inquiries)."
  },
  {
    title: "Right to Dispute Inaccurate Information",
    description: "You can dispute any information you believe is inaccurate. The bureau must investigate within 30 days."
  },
  {
    title: "Right to Have Inaccurate Information Corrected",
    description: "If the investigation finds an error, it must be corrected or deleted. The bureau must send you written results."
  },
  {
    title: "Right to Sue for Violations",
    description: "You can sue credit bureaus, furnishers, or users of your credit information who violate FCRA requirements."
  },
  {
    title: "Right to a Fraud Alert",
    description: "If you're a victim of identity theft, you can place a fraud alert on your credit report requiring extra verification."
  },
  {
    title: "Right to a Credit Freeze",
    description: "You can freeze your credit to prevent new accounts from being opened without your permission."
  },
  {
    title: "Right to Opt Out of Prescreened Offers",
    description: "You can opt out of receiving unsolicited credit card and insurance offers by calling 1-888-5-OPT-OUT."
  }
];

const fdcpaRights = [
  {
    title: "Right to Request Debt Validation",
    description: "Within 5 days of first contact, a collector must send you written notice of the debt amount, creditor name, and your right to dispute."
  },
  {
    title: "Right to Dispute the Debt",
    description: "You have 30 days to dispute the debt in writing. The collector must then provide verification before continuing collection."
  },
  {
    title: "Right to Stop Contact",
    description: "You can send a written request for the collector to stop contacting you. They must comply except to notify you of specific actions."
  },
  {
    title: "Protection from Harassment",
    description: "Collectors cannot harass, threaten, or abuse you. This includes excessive calls, profanity, or threats of violence."
  },
  {
    title: "Protection from False Statements",
    description: "Collectors cannot lie about the debt amount, their identity, or threaten legal actions they cannot take."
  },
  {
    title: "Protection from Unfair Practices",
    description: "Collectors cannot collect unauthorized amounts, deposit post-dated checks early, or contact you at inconvenient times."
  },
  {
    title: "Right to Privacy",
    description: "Collectors cannot discuss your debt with others (except your attorney, credit bureaus, or original creditor)."
  },
  {
    title: "Right to Sue for Violations",
    description: "You can sue collectors who violate FDCPA within one year and recover damages up to $1,000 plus attorney fees."
  }
];

export default function GlossaryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedFCRA, setExpandedFCRA] = useState<number | null>(null);
  const [expandedFDCPA, setExpandedFDCPA] = useState<number | null>(null);

  const filteredTerms = glossaryTerms.filter(
    item => 
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteNav />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm font-medium">Educational Resource</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              Glossary & Rights Library
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Understand credit terminology and know your rights under federal consumer protection laws.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FCRA Section */}
      <section className="py-16 px-6" id="fcra">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-blue-500 flex items-center justify-center text-white">
              <Scale className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold">Fair Credit Reporting Act (FCRA)</h2>
              <p className="text-muted-foreground">Your rights regarding credit bureaus and credit reports</p>
            </div>
          </div>

          <Card className="mb-8">
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-6">
                The FCRA is a federal law that regulates how credit bureaus collect, access, use, and share your personal information. 
                It gives you important rights to ensure the accuracy of your credit report and control who can see it.
              </p>
              
              <div className="space-y-3">
                {fcraRights.map((right, index) => (
                  <div
                    key={index}
                    className="border rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFCRA(expandedFCRA === index ? null : index)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/50 transition-colors"
                      data-testid={`fcra-right-${index}`}
                    >
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-blue-500 shrink-0" />
                        <span className="font-medium">{right.title}</span>
                      </div>
                      {expandedFCRA === index ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </button>
                    {expandedFCRA === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="px-4 pb-4 text-muted-foreground"
                      >
                        <p className="pl-8">{right.description}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FDCPA Section */}
      <section className="py-16 px-6 bg-secondary/30" id="fdcpa">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-purple-500 flex items-center justify-center text-white">
              <Gavel className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold">Fair Debt Collection Practices Act (FDCPA)</h2>
              <p className="text-muted-foreground">Your rights when dealing with debt collectors</p>
            </div>
          </div>

          <Card className="mb-8">
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-6">
                The FDCPA is a federal law that limits what debt collectors can do when collecting debts. 
                It protects you from abusive, unfair, and deceptive practices by third-party debt collectors.
              </p>
              
              <div className="space-y-3">
                {fdcpaRights.map((right, index) => (
                  <div
                    key={index}
                    className="border rounded-lg overflow-hidden bg-background"
                  >
                    <button
                      onClick={() => setExpandedFDCPA(expandedFDCPA === index ? null : index)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/50 transition-colors"
                      data-testid={`fdcpa-right-${index}`}
                    >
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-purple-500 shrink-0" />
                        <span className="font-medium">{right.title}</span>
                      </div>
                      {expandedFDCPA === index ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </button>
                    {expandedFDCPA === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="px-4 pb-4 text-muted-foreground"
                      >
                        <p className="pl-8">{right.description}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Glossary Section */}
      <section className="py-16 px-6" id="glossary">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-green-500 flex items-center justify-center text-white">
              <FileText className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold">Credit Glossary</h2>
              <p className="text-muted-foreground">Common terms explained in plain language</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-glossary-search"
            />
          </div>

          {/* Terms */}
          <div className="space-y-4">
            {filteredTerms.map((item, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-primary mb-1">{item.term}</h3>
                  <p className="text-muted-foreground text-sm">{item.definition}</p>
                </CardContent>
              </Card>
            ))}
            {filteredTerms.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No terms found matching "{searchTerm}"
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center max-w-3xl">
          <Users className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl font-display font-bold mb-4">Know Your Rights, Protect Your Credit</h2>
          <p className="text-xl text-blue-100 mb-8">
            If your rights have been violated or you have errors on your credit report, 
            our professionals can help you take action.
          </p>
          <a href="/#contact">
            <Button size="lg" variant="secondary" className="h-14 px-10 text-lg" data-testid="button-glossary-cta">
              Get Your Free Credit Audit
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
