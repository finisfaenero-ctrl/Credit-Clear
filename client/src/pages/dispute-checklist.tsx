import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  ClipboardList, 
  FileText, 
  CreditCard, 
  MessageSquare, 
  Upload,
  CheckCircle,
  AlertCircle,
  Download,
  Printer
} from "lucide-react";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const checklistItems = [
  {
    category: "Personal Identification",
    icon: <FileText className="w-5 h-5" />,
    color: "bg-blue-500",
    description: "You must prove your identity to the credit bureau",
    items: [
      { id: "name", label: "Your full legal name", required: true },
      { id: "address", label: "Current mailing address", required: true },
      { id: "ssn", label: "Social Security Number", required: true },
      { id: "dob", label: "Date of birth", required: true },
      { id: "id-copy", label: "Copy of government-issued ID (driver's license or passport)", required: true },
      { id: "address-proof", label: "Proof of address (utility bill, bank statement, etc.)", required: true }
    ]
  },
  {
    category: "Account Information",
    icon: <CreditCard className="w-5 h-5" />,
    color: "bg-green-500",
    description: "Be specific about which account you're disputing",
    items: [
      { id: "creditor-name", label: "Name of the creditor or collection agency", required: true },
      { id: "account-number", label: "Full or partial account number", required: true },
      { id: "account-type", label: "Type of account (credit card, loan, collection, etc.)", required: false },
      { id: "reported-balance", label: "Balance being reported (if applicable)", required: false },
      { id: "date-opened", label: "Date account was opened or date of delinquency", required: false }
    ]
  },
  {
    category: "Dispute Reason",
    icon: <MessageSquare className="w-5 h-5" />,
    color: "bg-purple-500",
    description: "Clearly explain why the information is inaccurate",
    items: [
      { id: "reason-statement", label: "Clear statement of what is inaccurate", required: true },
      { id: "specific-error", label: "Specific error (wrong balance, not my account, paid in full, etc.)", required: true },
      { id: "correct-info", label: "What the correct information should be", required: false },
      { id: "request-action", label: "Request for specific action (delete, update, correct)", required: true }
    ]
  },
  {
    category: "Supporting Documentation",
    icon: <Upload className="w-5 h-5" />,
    color: "bg-orange-500",
    description: "Evidence strengthens your dispute significantly",
    items: [
      { id: "credit-report", label: "Copy of credit report with disputed item highlighted", required: false },
      { id: "payment-proof", label: "Proof of payment (cancelled checks, bank statements)", required: false },
      { id: "correspondence", label: "Any correspondence with creditor", required: false },
      { id: "identity-theft", label: "Police report (if identity theft)", required: false },
      { id: "court-docs", label: "Court documents (if bankruptcy or judgment)", required: false }
    ]
  }
];

const disputeReasons = [
  "This account does not belong to me",
  "The balance is incorrect",
  "This account was paid in full",
  "This account was included in bankruptcy",
  "The payment history is inaccurate",
  "This account is past the 7-year reporting period",
  "This is a duplicate account",
  "I was an authorized user, not the account holder",
  "The dates reported are wrong",
  "This debt was settled for less than full balance"
];

export default function DisputeChecklistPage() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const totalRequired = checklistItems.flatMap(c => c.items.filter(i => i.required)).length;
  const checkedRequired = checklistItems
    .flatMap(c => c.items.filter(i => i.required))
    .filter(i => checkedItems[i.id]).length;

  const progress = Math.round((checkedRequired / totalRequired) * 100);

  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteNav />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6">
              <ClipboardList className="w-4 h-4" />
              <span className="text-sm font-medium">Educational Resource</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              Dispute Letter Checklist
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to include in your credit dispute letter to maximize your chances of success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="py-8 px-6 border-b border-border sticky top-16 bg-background/95 backdrop-blur-sm z-40">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Required Items Completed</span>
            <span className="text-primary font-bold">{checkedRequired} of {totalRequired}</span>
          </div>
          <div className="w-full bg-secondary h-3 rounded-full overflow-hidden">
            <motion.div
              className="bg-primary h-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          {progress === 100 && (
            <div className="flex items-center gap-2 text-green-600 mt-2">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">All required items checked! Your dispute letter is ready.</span>
            </div>
          )}
        </div>
      </section>

      {/* Checklist */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            {checklistItems.map((category, catIndex) => (
              <Card key={catIndex}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center text-white`}>
                      {category.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl">{category.category}</CardTitle>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.items.map((item) => (
                      <label
                        key={item.id}
                        className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                          checkedItems[item.id] 
                            ? "border-green-500 bg-green-50 dark:bg-green-900/20" 
                            : "border-border hover:border-primary/50"
                        }`}
                        data-testid={`checkbox-${item.id}`}
                      >
                        <Checkbox
                          checked={checkedItems[item.id] || false}
                          onCheckedChange={() => toggleItem(item.id)}
                          className="mt-0.5"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className={checkedItems[item.id] ? "line-through text-muted-foreground" : ""}>
                              {item.label}
                            </span>
                            {item.required && (
                              <span className="text-xs bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 px-2 py-0.5 rounded">
                                Required
                              </span>
                            )}
                          </div>
                        </div>
                        {checkedItems[item.id] && (
                          <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                        )}
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Dispute Reasons */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-display font-bold text-center mb-8">Common Dispute Reasons</h2>
          <p className="text-center text-muted-foreground mb-8">
            Choose one of these reasons or write your own specific explanation:
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            {disputeReasons.map((reason, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-background rounded-lg border border-border"
              >
                <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Letter Format */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-display font-bold text-center mb-8">Sample Dispute Letter Format</h2>
          <Card className="bg-secondary/20">
            <CardContent className="p-8 font-mono text-sm leading-relaxed">
              <div className="space-y-4">
                <p>[Your Full Name]<br/>[Your Address]<br/>[City, State ZIP]<br/>[Date]</p>
                <p>[Credit Bureau Name]<br/>[Bureau Address]</p>
                <p><strong>Re: Dispute of Inaccurate Information</strong></p>
                <p>Dear Sir/Madam,</p>
                <p>I am writing to dispute the following information in my credit file. The item(s) I am disputing are highlighted on the attached credit report.</p>
                <p><strong>Account Name:</strong> [Creditor Name]<br/>
                <strong>Account Number:</strong> [Account Number]<br/>
                <strong>Reason for Dispute:</strong> [Specific reason]</p>
                <p>I am requesting that this item be [deleted/corrected] because [explanation].</p>
                <p>Enclosed are copies of [list supporting documents] supporting my position.</p>
                <p>Please investigate this matter and delete/correct the disputed item(s) as soon as possible.</p>
                <p>Sincerely,<br/>[Your Signature]<br/>[Your Printed Name]</p>
                <p className="text-muted-foreground">Enclosures: [List all documents you're including]</p>
              </div>
            </CardContent>
          </Card>
          <div className="flex justify-center gap-4 mt-6">
            <Button variant="outline" className="gap-2" data-testid="button-print">
              <Printer className="w-4 h-4" />
              Print Checklist
            </Button>
          </div>
        </div>
      </section>

      {/* Important Tips */}
      <section className="py-16 px-6 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-display font-bold text-center mb-8">Important Tips</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 rounded-xl p-6">
              <CheckCircle className="w-8 h-8 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Do</h3>
              <ul className="space-y-2 text-blue-100 text-sm">
                <li>• Send via certified mail with return receipt</li>
                <li>• Keep copies of everything you send</li>
                <li>• Be specific and factual</li>
                <li>• Dispute with all three bureaus separately</li>
                <li>• Follow up if no response in 30 days</li>
              </ul>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <AlertCircle className="w-8 h-8 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Don't</h3>
              <ul className="space-y-2 text-blue-100 text-sm">
                <li>• Send original documents (only copies)</li>
                <li>• Dispute too many items at once</li>
                <li>• Use form letters found online</li>
                <li>• Be emotional or threatening</li>
                <li>• Ignore the bureau's response</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl font-display font-bold mb-4">Need Professional Help?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Our credit repair professionals can handle the entire dispute process for you, 
            maximizing your chances of successful deletions.
          </p>
          <a href="/#contact">
            <Button size="lg" className="h-14 px-10 text-lg" data-testid="button-checklist-cta">
              Get Your Free Credit Audit
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
