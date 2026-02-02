import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Home, 
  Calculator, 
  CheckCircle, 
  CreditCard, 
  PiggyBank, 
  FileCheck, 
  Search, 
  Key,
  ArrowRight,
  Lock,
  TrendingUp,
  Calendar
} from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const roadmapSteps = [
  {
    month: "Month 1-2",
    title: "Check & Clean Your Credit",
    description: "Pull your credit reports from all three bureaus. Identify errors, delinquent accounts, and areas for improvement. This is where we can help clear negative items.",
    icon: <CreditCard className="w-6 h-6" />,
    color: "bg-blue-500",
    tasks: [
      "Get free credit reports from AnnualCreditReport.com",
      "Review all three reports for errors",
      "Dispute inaccurate information",
      "Contact CreditClear for professional help with deletions"
    ]
  },
  {
    month: "Month 2-4",
    title: "Build Your Down Payment",
    description: "Start saving aggressively. Most conventional loans require 3-20% down. FHA loans can be as low as 3.5% with a credit score of 580+.",
    icon: <PiggyBank className="w-6 h-6" />,
    color: "bg-green-500",
    tasks: [
      "Open a dedicated savings account",
      "Set up automatic transfers",
      "Research down payment assistance programs",
      "Consider gift money from family"
    ]
  },
  {
    month: "Month 4-6",
    title: "Lower Your Debt-to-Income Ratio",
    description: "Lenders want your DTI below 43% (ideally under 36%). Pay down credit cards and avoid new debt. Use our calculator below to check your ratio.",
    icon: <TrendingUp className="w-6 h-6" />,
    color: "bg-purple-500",
    tasks: [
      "Calculate your current DTI ratio",
      "Pay off high-interest debt first",
      "Avoid opening new credit accounts",
      "Keep credit utilization under 30%"
    ]
  },
  {
    month: "Month 6-8",
    title: "Get Pre-Approved",
    description: "Once your credit is clean and DTI is in check, get pre-approved for a mortgage. This shows sellers you're serious and tells you exactly what you can afford.",
    icon: <FileCheck className="w-6 h-6" />,
    color: "bg-orange-500",
    tasks: [
      "Gather financial documents (tax returns, pay stubs, bank statements)",
      "Shop multiple lenders for best rates",
      "Get a pre-approval letter",
      "Understand your maximum budget"
    ]
  },
  {
    month: "Month 8-10",
    title: "House Hunt",
    description: "With pre-approval in hand, start shopping! Work with a real estate agent, attend open houses, and stay within your budget.",
    icon: <Search className="w-6 h-6" />,
    color: "bg-pink-500",
    tasks: [
      "Find a buyer's agent",
      "Create your must-have list",
      "Research neighborhoods",
      "Attend open houses and schedule showings"
    ]
  },
  {
    month: "Month 10-12",
    title: "Close on Your Home",
    description: "Make an offer, negotiate, complete the inspection, and close! You're now a homeowner.",
    icon: <Key className="w-6 h-6" />,
    color: "bg-yellow-500",
    tasks: [
      "Make a competitive offer",
      "Complete home inspection",
      "Lock in your interest rate",
      "Sign closing documents and get your keys!"
    ]
  }
];

export default function RoadmapPage() {
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [housingPayment, setHousingPayment] = useState("");
  const [carPayment, setCarPayment] = useState("");
  const [creditCards, setCreditCards] = useState("");
  const [studentLoans, setStudentLoans] = useState("");
  const [otherDebts, setOtherDebts] = useState("");
  const [email, setEmail] = useState("");
  const [showEmailGate, setShowEmailGate] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [calculatedDTI, setCalculatedDTI] = useState(0);

  const saveLead = useMutation({
    mutationFn: async (data: { email: string; notes: string }) => {
      return apiRequest("POST", "/api/leads", {
        name: "DTI Calculator User",
        email: data.email,
        notes: data.notes
      });
    }
  });

  const calculateDTI = () => {
    const income = parseFloat(monthlyIncome) || 0;
    const debts = 
      (parseFloat(housingPayment) || 0) +
      (parseFloat(carPayment) || 0) +
      (parseFloat(creditCards) || 0) +
      (parseFloat(studentLoans) || 0) +
      (parseFloat(otherDebts) || 0);
    
    if (income > 0) {
      const dti = (debts / income) * 100;
      setCalculatedDTI(Math.round(dti * 10) / 10);
      setShowEmailGate(true);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      await saveLead.mutateAsync({
        email,
        notes: `DTI Calculator Lead - Calculated DTI: ${calculatedDTI}%, Monthly Income: $${monthlyIncome}, Total Debts: $${(parseFloat(housingPayment) || 0) + (parseFloat(carPayment) || 0) + (parseFloat(creditCards) || 0) + (parseFloat(studentLoans) || 0) + (parseFloat(otherDebts) || 0)}`
      });
      setShowResults(true);
      setShowEmailGate(false);
    }
  };

  const getDTIStatus = () => {
    if (calculatedDTI <= 36) {
      return { 
        label: "Excellent", 
        color: "text-green-600", 
        bg: "bg-green-100",
        message: "Your debt-to-income ratio is in great shape! You're likely to qualify for the best mortgage rates."
      };
    } else if (calculatedDTI <= 43) {
      return { 
        label: "Acceptable", 
        color: "text-yellow-600", 
        bg: "bg-yellow-100",
        message: "Your DTI is acceptable for most lenders, but paying down some debt could help you get better rates."
      };
    } else if (calculatedDTI <= 50) {
      return { 
        label: "High", 
        color: "text-orange-600", 
        bg: "bg-orange-100",
        message: "Your DTI is higher than preferred. Focus on paying down debt or increasing income before applying for a mortgage."
      };
    } else {
      return { 
        label: "Too High", 
        color: "text-red-600", 
        bg: "bg-red-100",
        message: "Your DTI is too high for most lenders. Let's work together to clear some accounts and lower your debt obligations."
      };
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteNav />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6">
              <Home className="w-4 h-4" />
              <span className="text-sm font-medium">Free Educational Resource</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground">
              Homebuyer's Roadmap
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Your step-by-step guide to securing a home in 6-12 months. From credit repair to closing day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-display font-bold text-center mb-12">Your 12-Month Journey to Homeownership</h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-1/2" />
            
            {roadmapSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-start gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-8 md:left-1/2 w-4 h-4 rounded-full ${step.color} transform -translate-x-1/2 ring-4 ring-background z-10`} />
                
                {/* Content card */}
                <Card className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-lg ${step.color} flex items-center justify-center text-white`}>
                        {step.icon}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-primary">{step.month}</div>
                        <CardTitle className="text-lg">{step.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">{step.description}</p>
                    <ul className="space-y-2">
                      {step.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DTI Calculator Section */}
      <section id="calculator" className="py-16 px-6 bg-secondary/30" data-testid="section-dti-calculator">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-4">
              <Calculator className="w-4 h-4" />
              <span className="text-sm font-medium">Free Tool</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Debt-to-Income Calculator</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find out if your debt-to-income ratio is mortgage-ready. Lenders typically want to see a DTI below 43%.
            </p>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              {!showEmailGate && !showResults && (
                <form onSubmit={(e) => { e.preventDefault(); calculateDTI(); }} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="income" className="text-base font-semibold">Monthly Gross Income</Label>
                    <p className="text-sm text-muted-foreground">Your total income before taxes</p>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <Input
                        id="income"
                        type="number"
                        placeholder="5,000"
                        value={monthlyIncome}
                        onChange={(e) => setMonthlyIncome(e.target.value)}
                        className="pl-8"
                        data-testid="input-monthly-income"
                        required
                      />
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold mb-4">Monthly Debt Payments</h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="housing">Housing (Rent/Mortgage)</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                          <Input
                            id="housing"
                            type="number"
                            placeholder="1,500"
                            value={housingPayment}
                            onChange={(e) => setHousingPayment(e.target.value)}
                            className="pl-8"
                            data-testid="input-housing"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="car">Car Payments</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                          <Input
                            id="car"
                            type="number"
                            placeholder="400"
                            value={carPayment}
                            onChange={(e) => setCarPayment(e.target.value)}
                            className="pl-8"
                            data-testid="input-car"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="credit">Credit Card Minimums</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                          <Input
                            id="credit"
                            type="number"
                            placeholder="200"
                            value={creditCards}
                            onChange={(e) => setCreditCards(e.target.value)}
                            className="pl-8"
                            data-testid="input-credit-cards"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="student">Student Loans</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                          <Input
                            id="student"
                            type="number"
                            placeholder="300"
                            value={studentLoans}
                            onChange={(e) => setStudentLoans(e.target.value)}
                            className="pl-8"
                            data-testid="input-student-loans"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="other">Other Monthly Debts</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                          <Input
                            id="other"
                            type="number"
                            placeholder="0"
                            value={otherDebts}
                            onChange={(e) => setOtherDebts(e.target.value)}
                            className="pl-8"
                            data-testid="input-other-debts"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-12 text-lg" data-testid="button-calculate">
                    <Calculator className="w-5 h-5 mr-2" />
                    Calculate My DTI
                  </Button>
                </form>
              )}

              {showEmailGate && !showResults && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Lock className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Your Results Are Ready!</h3>
                  <p className="text-muted-foreground mb-6">
                    Enter your email to unlock your personalized DTI analysis and get tips to improve your mortgage readiness.
                  </p>
                  <form onSubmit={handleEmailSubmit} className="max-w-sm mx-auto space-y-4">
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      data-testid="input-email-gate"
                    />
                    <Button type="submit" className="w-full" disabled={saveLead.isPending} data-testid="button-unlock-results">
                      {saveLead.isPending ? "Saving..." : "Unlock My Results"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                  <p className="text-xs text-muted-foreground mt-4">
                    We'll send you helpful credit tips. Unsubscribe anytime.
                  </p>
                </motion.div>
              )}

              {showResults && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className={`w-24 h-24 rounded-full ${getDTIStatus().bg} flex items-center justify-center mx-auto mb-6`}>
                    <span className={`text-3xl font-bold ${getDTIStatus().color}`}>{calculatedDTI}%</span>
                  </div>
                  <div className={`inline-block px-4 py-1 rounded-full ${getDTIStatus().bg} ${getDTIStatus().color} font-semibold mb-4`}>
                    {getDTIStatus().label}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Your Debt-to-Income Ratio</h3>
                  <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                    {getDTIStatus().message}
                  </p>
                  
                  <div className="bg-secondary/50 rounded-xl p-6 text-left max-w-md mx-auto">
                    <h4 className="font-semibold mb-3">DTI Benchmarks:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between">
                        <span>Excellent (Best rates)</span>
                        <span className="text-green-600 font-medium">36% or less</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Acceptable (Qualifies)</span>
                        <span className="text-yellow-600 font-medium">37% - 43%</span>
                      </li>
                      <li className="flex justify-between">
                        <span>High (May need improvement)</span>
                        <span className="text-orange-600 font-medium">44% - 50%</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Too High (Unlikely to qualify)</span>
                        <span className="text-red-600 font-medium">50%+</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8">
                    <a href="/#contact">
                      <Button size="lg" data-testid="button-get-help">
                        Get Help Lowering Your Debt
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </a>
                  </div>

                  <button
                    onClick={() => {
                      setShowResults(false);
                      setShowEmailGate(false);
                      setMonthlyIncome("");
                      setHousingPayment("");
                      setCarPayment("");
                      setCreditCards("");
                      setStudentLoans("");
                      setOtherDebts("");
                      setEmail("");
                    }}
                    className="mt-4 text-sm text-primary hover:underline"
                    data-testid="button-recalculate"
                  >
                    Calculate Again
                  </button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center max-w-3xl">
          <Calendar className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            The first step is getting your credit in order. Let us help you clear those delinquent accounts holding you back.
          </p>
          <a href="/#contact">
            <Button size="lg" variant="secondary" className="h-14 px-10 text-lg" data-testid="button-roadmap-cta">
              Get Your Free Credit Audit
            </Button>
          </a>
        </div>
      </section>

      <footer className="py-12 bg-background border-t border-border text-center text-muted-foreground text-sm">
        <p>&copy; 2024 CreditClear Agency. All rights reserved.</p>
        <p className="mt-2">FCRA Compliant • Secure Data Handling</p>
      </footer>
    </div>
  );
}
