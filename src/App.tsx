import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Onboarding from "./pages/Onboarding";
import Today from "./pages/Today";
import Opportunities from "./pages/Opportunities";
import OpportunityEva from "./pages/OpportunityEva";
import PlanCreated from "./pages/PlanCreated";
import PlanLenders from "./pages/PlanLenders";
import PlanConfirm from "./pages/PlanConfirm";
import PlanApproved from "./pages/PlanApproved";
import ConnectAccounts from "./pages/ConnectAccounts";
import Subscription from "./pages/Subscription";
import SubscriptionCancel from "./pages/SubscriptionCancel";
import SubscriptionSuccess from "./pages/SubscriptionSuccess";
import AutoTransferSetup from "./pages/AutoTransferSetup";
import AutoTransferSuccess from "./pages/AutoTransferSuccess";
import Messages from "./pages/Messages";
import MessagesExperian from "./pages/MessagesExperian";
import Eva from "./pages/Eva";
import You from "./pages/You";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/today" element={<Today />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/opportunities-connected" element={<Opportunities />} />
          <Route path="/opportunities/:id/ask-eva" element={<OpportunityEva />} />
          <Route path="/plan/created" element={<PlanCreated />} />
          <Route path="/plan/recommendations" element={<PlanCreated />} />
          <Route path="/plan/lenders" element={<PlanLenders />} />
          <Route path="/plan/confirm" element={<PlanConfirm />} />
          <Route path="/plan/approved" element={<PlanApproved />} />
          <Route path="/connect-accounts" element={<ConnectAccounts />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/subscription/cancel" element={<SubscriptionCancel />} />
          <Route path="/subscription/success" element={<SubscriptionSuccess />} />
          <Route path="/savings/auto-transfer/setup" element={<AutoTransferSetup />} />
          <Route path="/savings/auto-transfer/success" element={<AutoTransferSuccess />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/messages/experian" element={<MessagesExperian />} />
          <Route path="/eva" element={<Eva />} />
          <Route path="/you" element={<You />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
