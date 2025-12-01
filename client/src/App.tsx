import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Read from "@/pages/Read";
import Write from "@/pages/Write";
import { Navbar } from "@/components/Navbar";
import bgImage from "@assets/generated_images/subtle_parchment_paper_texture_background.png";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/read/:id" component={Read} />
      <Route path="/write" component={Write} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div 
          className="min-h-screen bg-background font-sans"
          style={{
             backgroundImage: `url(${bgImage})`,
             backgroundBlendMode: 'multiply',
          }}
        >
          <Toaster />
          <Navbar />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
