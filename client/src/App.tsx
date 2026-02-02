import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/landing";
import ServicesPage from "@/pages/services";
import FaqPage from "@/pages/faq";
import RoadmapPage from "@/pages/roadmap";
import CreditReportWalkthroughPage from "@/pages/credit-report-walkthrough";
import DisputeChecklistPage from "@/pages/dispute-checklist";
import GlossaryPage from "@/pages/glossary";
import NotFound from "@/pages/not-found";
import { ChatWidget } from "@/components/ChatWidget";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/faq" component={FaqPage} />
      <Route path="/roadmap" component={RoadmapPage} />
      <Route path="/credit-report-walkthrough" component={CreditReportWalkthroughPage} />
      <Route path="/dispute-checklist" component={DisputeChecklistPage} />
      <Route path="/glossary" component={GlossaryPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <ChatWidget />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
