import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, ShieldCheck, ArrowRight, Zap, AlertTriangle, FileText } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "wouter";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">CreditClear</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Link href="/services" data-testid="link-nav-services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Services
            </Link>
            <Link href="/faq" data-testid="link-nav-faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
            <a href="#contact" className="inline-flex" data-testid="link-nav-get-started">
              <Button variant="default" size="sm" className="ml-2" data-testid="nav-cta">
                Get Started
              </Button>
            </a>
            <a
              href="tel:+15551234567"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-nav-phone"
            >
              (555) 123-4567
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
           <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="container mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-8"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Deletions done right.</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-display font-extrabold tracking-tight leading-[1.1] text-foreground">
              Don't Let Old Accounts <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Drag You Down.</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              We specialize in clearing delinquent accounts that damage your score. 
              <span className="text-foreground font-medium"> Fast, legal, and guaranteed.</span>
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="inline-flex" data-testid="link-hero-cta-primary">
                <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/25" data-testid="hero-cta-primary">
                  Start Free Analysis
                </Button>
              </a>
              <a href="#process" className="inline-flex" data-testid="link-hero-cta-secondary">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg bg-background/50 backdrop-blur-sm" data-testid="hero-cta-secondary">
                  View Our Process
                </Button>
              </a>
            </motion.div>
            
            <motion.div variants={fadeIn} className="pt-4 flex items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>FCRA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Money Back Guarantee</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/20">
               <img src={heroBg} alt="Financial Freedom" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
               
               {/* Floating Cards Mockup */}
               <motion.div 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.6 }}
                 className="absolute bottom-12 left-12 right-12 bg-card/90 backdrop-blur-md p-6 rounded-xl border border-border shadow-xl"
               >
                 <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-foreground">Delinquent Account</h3>
                      <p className="text-sm text-muted-foreground">Status: Removed</p>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                 </div>
                 <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: "0%" }}
                     animate={{ width: "100%" }}
                     transition={{ duration: 1.5, delay: 1 }}
                     className="bg-green-500 h-full"
                   />
                 </div>
                 <div className="mt-2 text-xs text-right text-green-600 font-medium">Successfully Deleted</div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="process" className="py-24 bg-secondary/30 relative" data-testid="section-process">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">Clear and Upfront Timelines</h2>
            <p className="text-lg text-muted-foreground">
              We don't overpromise. We deliver. Your negatives should be gone in 30-45 days on average. Here is exactly what to expect.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <TimelineCard 
              days="5 - 10" 
              label="Business Days"
              title="Paid in Full / Overpaid"
              description="Simple resolution for accounts that are already paid or overpaid."
              icon={<Zap className="w-6 h-6 text-yellow-500" />}
              color="border-yellow-500/50"
              bg="bg-yellow-500/5"
            />
            <TimelineCard 
              days="15 - 30" 
              label="Days"
              title="Disputes Filed"
              description="Accelerated processing for accounts with disputes already filed before we take over."
              icon={<FileText className="w-6 h-6 text-blue-500" />}
              color="border-blue-500/50"
              bg="bg-blue-500/5"
            />
            <TimelineCard 
              days="30 - 45" 
              label="Days"
              title="Standard Charged-Off"
              description="Delinquent accounts with no prior disputes. Includes full FCRA 30-day investigation window."
              icon={<Clock className="w-6 h-6 text-primary" />}
              color="border-primary/50"
              bg="bg-primary/5"
              featured={true}
            />
            <TimelineCard 
              days="45 - 60" 
              label="Days"
              title="Stubborn Cases"
              description="Worst case scenarios. If not deleted within 60 days, you get your money back."
              icon={<AlertTriangle className="w-6 h-6 text-orange-500" />}
              color="border-orange-500/50"
              bg="bg-orange-500/5"
            />
          </div>
        </div>
      </section>

      {/* Trust & Guarantee Section */}
      <section className="py-24 px-6 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto relative z-10 text-center">
          <ShieldCheck className="w-20 h-20 mx-auto mb-8 opacity-90" />
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">60-Day Money Back Guarantee</h2>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-12 leading-relaxed">
            We are confident in our process. For stubborn cases, if we can't delete the account within 60 days, you get a full refund. No questions asked.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
             <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <div className="text-4xl font-bold mb-2">&lt; 14 Days</div>
                <div className="text-blue-200">Fastest Deletion</div>
             </div>
             <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-blue-200">FCRA Compliant</div>
             </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6" data-testid="section-contact">
         <div className="container mx-auto max-w-4xl">
            <div className="bg-card shadow-2xl rounded-3xl overflow-hidden border border-border flex flex-col md:flex-row">
               <div className="p-12 md:w-1/2 bg-muted/30">
                  <h3 className="text-3xl font-display font-bold mb-4">Start Your Clean Slate</h3>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form to get a free analysis of your negative accounts. We'll give you an estimated timeline immediately.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">Analyze</div>
                        <div className="text-sm text-muted-foreground">We review your report</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">Dispute</div>
                        <div className="text-sm text-muted-foreground">We file targeted disputes</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">Clear</div>
                        <div className="text-sm text-muted-foreground">Accounts are removed</div>
                      </div>
                    </div>
                  </div>
               </div>
               
               <div className="p-12 md:w-1/2 bg-background">
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                     <div className="space-y-2">
                       <Label htmlFor="name">Full Name</Label>
                       <Input id="name" placeholder="John Doe" data-testid="input-name" />
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="email">Email Address</Label>
                       <Input id="email" type="email" placeholder="john@example.com" data-testid="input-email" />
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="phone">Phone Number</Label>
                       <Input id="phone" type="tel" placeholder="(555) 123-4567" data-testid="input-phone" />
                     </div>
                     <div className="space-y-2">
                       <Label htmlFor="message">Tell us about your situation</Label>
                       <Textarea id="message" placeholder="I have 2 charge-offs..." data-testid="input-message" />
                     </div>
                     <Button className="w-full h-12 text-lg mt-2" data-testid="button-submit">Get Free Analysis</Button>
                  </form>
               </div>
            </div>
         </div>
      </section>
      
      <footer className="py-12 bg-background border-t border-border text-center text-muted-foreground text-sm">
        <p>&copy; 2024 CreditClear Agency. All rights reserved.</p>
        <p className="mt-2">FCRA Compliant • Secure Data Handling</p>
      </footer>
    </div>
  );
}

function TimelineCard({ days, label, title, description, icon, color, bg, featured = false }: any) {
  return (
    <Card className={`relative overflow-hidden border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${color} ${bg} ${featured ? 'ring-4 ring-primary/20 scale-105 shadow-xl z-10 bg-background' : 'bg-background/50'}`}>
      <CardContent className="p-6 pt-8">
        <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-6 border ${color}`}>
          {icon}
        </div>
        <div className="mb-2">
          <span className="text-4xl font-display font-bold tracking-tight text-foreground">{days}</span>
          <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider ml-2 block mt-1">{label}</span>
        </div>
        <h3 className="text-xl font-bold mb-3 mt-4 text-foreground">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
