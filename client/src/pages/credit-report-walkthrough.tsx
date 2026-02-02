import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  User, 
  Building2, 
  CreditCard, 
  AlertTriangle, 
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Eye,
  Search,
  Clock,
  DollarSign
} from "lucide-react";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const reportSections = [
  {
    id: 1,
    title: "Personal Information",
    icon: <User className="w-6 h-6" />,
    color: "bg-blue-500",
    description: "This section contains your identifying information. Errors here can lead to mixed files with someone else.",
    items: [
      { label: "Full Name", example: "John Michael Smith", tip: "Check for misspellings or name variations" },
      { label: "Current Address", example: "123 Main St, Anytown, ST 12345", tip: "Should match your current residence" },
      { label: "Previous Addresses", example: "Listed for the past 7-10 years", tip: "Old addresses are normal" },
      { label: "Social Security Number", example: "XXX-XX-1234 (partial)", tip: "Only last 4 digits shown for security" },
      { label: "Date of Birth", example: "01/15/1985", tip: "Must be accurate" },
      { label: "Employment Information", example: "Current/previous employers", tip: "May be outdated - not scored" }
    ],
    whatToCheck: [
      "Verify your name is spelled correctly",
      "Confirm your SSN is accurate",
      "Check that addresses belong to you",
      "Look for unknown employers or aliases"
    ]
  },
  {
    id: 2,
    title: "Account Information (Trade Lines)",
    icon: <CreditCard className="w-6 h-6" />,
    color: "bg-green-500",
    description: "This is the meat of your report - every credit account you've ever opened. Each account shows payment history and current status.",
    items: [
      { label: "Creditor Name", example: "Bank of America, Chase, Capital One", tip: "The company that extended credit" },
      { label: "Account Number", example: "Partially masked for security", tip: "Used to identify specific accounts" },
      { label: "Account Type", example: "Revolving, Installment, Mortgage", tip: "Different types affect score differently" },
      { label: "Date Opened", example: "03/2019", tip: "Older accounts help your score" },
      { label: "Credit Limit/Loan Amount", example: "$5,000 limit or $15,000 loan", tip: "Used to calculate utilization" },
      { label: "Current Balance", example: "$1,234", tip: "What you currently owe" },
      { label: "Payment Status", example: "Current, 30 Days Late, Charged-Off", tip: "Critical for your score" },
      { label: "Payment History", example: "24-month grid showing each month", tip: "Shows pattern of on-time payments" }
    ],
    whatToCheck: [
      "Look for accounts you don't recognize",
      "Verify balances are accurate",
      "Check that closed accounts show $0 balance",
      "Confirm payment history is correct",
      "Look for duplicate accounts"
    ]
  },
  {
    id: 3,
    title: "Public Records",
    icon: <Building2 className="w-6 h-6" />,
    color: "bg-purple-500",
    description: "Public records include bankruptcies, civil judgments, and tax liens. These have major negative impacts on your score.",
    items: [
      { label: "Bankruptcies", example: "Chapter 7 filed 01/2020", tip: "Stays on report 7-10 years" },
      { label: "Civil Judgments", example: "Removed as of 2018", tip: "No longer reported by credit bureaus" },
      { label: "Tax Liens", example: "Removed as of 2018", tip: "Unpaid tax liens no longer reported" }
    ],
    whatToCheck: [
      "Bankruptcies should be removed after 7-10 years",
      "Verify any listed bankruptcies are actually yours",
      "Judgments and tax liens should NOT appear (removed in 2018)"
    ]
  },
  {
    id: 4,
    title: "Credit Inquiries",
    icon: <Search className="w-6 h-6" />,
    color: "bg-orange-500",
    description: "Inquiries show who has pulled your credit. Hard inquiries affect your score; soft inquiries don't.",
    items: [
      { label: "Hard Inquiries", example: "When you apply for credit", tip: "Can lower score temporarily (2 years)" },
      { label: "Soft Inquiries", example: "Pre-approvals, background checks", tip: "Don't affect your score at all" }
    ],
    whatToCheck: [
      "Look for hard inquiries you don't remember authorizing",
      "Multiple inquiries for same loan type within 14-45 days count as one",
      "Dispute unauthorized hard inquiries",
      "Soft inquiries are for your information only"
    ]
  },
  {
    id: 5,
    title: "Negative Items & Collections",
    icon: <AlertTriangle className="w-6 h-6" />,
    color: "bg-red-500",
    description: "These are the items hurting your score the most. This is where CreditClear focuses our efforts.",
    items: [
      { label: "Late Payments", example: "30, 60, 90, 120+ days late", tip: "Each level hurts more" },
      { label: "Collections", example: "Medical bills, utility bills sent to collectors", tip: "Can be disputed or negotiated" },
      { label: "Charge-Offs", example: "Creditor wrote off as bad debt", tip: "Still can be collected upon" },
      { label: "Repossessions", example: "Vehicle taken back by lender", tip: "Stays 7 years from first delinquency" },
      { label: "Foreclosures", example: "Home taken by mortgage lender", tip: "Stays 7 years" }
    ],
    whatToCheck: [
      "Verify the debt is actually yours",
      "Check that the amount is correct",
      "Confirm the date of first delinquency",
      "Look for items past the 7-year mark",
      "Check for duplicate collection accounts"
    ]
  }
];

export default function CreditReportWalkthroughPage() {
  const [activeSection, setActiveSection] = useState(0);
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const handleSectionChange = (index: number) => {
    setActiveSection(index);
    setExpandedItem(null);
  };

  const currentSection = reportSections[activeSection];

  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteNav />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6">
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">Educational Resource</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              How to Read Your Credit Report
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              An interactive walkthrough of every section of your Experian credit report. 
              Learn what to look for and what to dispute.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Walkthrough */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Section Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist">
            {reportSections.map((section, index) => (
              <button
                key={section.id}
                onClick={() => handleSectionChange(index)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeSection === index
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                }`}
                data-testid={`button-section-${index}`}
                role="tab"
                aria-selected={activeSection === index}
              >
                {section.icon}
                <span className="hidden md:inline">{section.title}</span>
                <span className="md:hidden">{index + 1}</span>
              </button>
            ))}
          </div>

          {/* Section Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl ${currentSection.color} flex items-center justify-center text-white`}>
                      {currentSection.icon}
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Section {activeSection + 1} of {reportSections.length}</div>
                      <CardTitle className="text-2xl">{currentSection.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-muted-foreground mb-8">{currentSection.description}</p>

                  {/* Items in this section */}
                  <div className="space-y-3 mb-8">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <Eye className="w-5 h-5 text-primary" />
                      What You'll See
                    </h3>
                    {currentSection.items.map((item, index) => (
                      <div
                        key={index}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          expandedItem === index ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setExpandedItem(expandedItem === index ? null : index)}
                        data-testid={`item-${activeSection}-${index}`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="font-medium">{item.label}</div>
                          <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${expandedItem === index ? "rotate-90" : ""}`} />
                        </div>
                        {expandedItem === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-3 pt-3 border-t border-border"
                          >
                            <div className="text-sm text-muted-foreground mb-2">
                              <strong>Example:</strong> {item.example}
                            </div>
                            <div className="text-sm bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 p-2 rounded">
                              <strong>Tip:</strong> {item.tip}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* What to Check */}
                  <div className="bg-secondary/50 rounded-xl p-6">
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-4">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      What to Check For
                    </h3>
                    <ul className="space-y-2">
                      {currentSection.whatToCheck.map((check, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation Buttons */}
              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setActiveSection(Math.max(0, activeSection - 1))}
                  disabled={activeSection === 0}
                  data-testid="button-prev-section"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous Section
                </Button>
                <Button
                  onClick={() => setActiveSection(Math.min(reportSections.length - 1, activeSection + 1))}
                  disabled={activeSection === reportSections.length - 1}
                  data-testid="button-next-section"
                >
                  Next Section
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Quick Reference */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-display font-bold text-center mb-8">Quick Reference: Key Time Limits</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="w-10 h-10 mx-auto mb-4 text-primary" />
                <div className="text-3xl font-bold mb-2">7 Years</div>
                <div className="text-muted-foreground text-sm">
                  Late payments, collections, charge-offs, and most negative items
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <DollarSign className="w-10 h-10 mx-auto mb-4 text-green-500" />
                <div className="text-3xl font-bold mb-2">10 Years</div>
                <div className="text-muted-foreground text-sm">
                  Chapter 7 bankruptcy (Chapter 13 is 7 years)
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Search className="w-10 h-10 mx-auto mb-4 text-orange-500" />
                <div className="text-3xl font-bold mb-2">2 Years</div>
                <div className="text-muted-foreground text-sm">
                  Hard inquiries (only affect score for 1 year)
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl font-display font-bold mb-4">Found Errors on Your Report?</h2>
          <p className="text-xl text-blue-100 mb-8">
            We can help you dispute inaccurate items and get them removed from your credit report.
          </p>
          <a href="/#contact">
            <Button size="lg" variant="secondary" className="h-14 px-10 text-lg" data-testid="button-walkthrough-cta">
              Get Your Free Credit Audit
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
