import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Verve from "./pages/Verve";
import Spotify from "./pages/Spotify";
import Figma from "./pages/Figma";
import Notion from "./pages/Notion";
import Explorations from "./pages/Explorations";
import Courses from "./pages/Courses";
import Projects from "./pages/Projects";
import EntryPage from "./pages/EntryPage";
import Contact from "./pages/Contact";
import ScrollToHash from "./components/ScrollToHash";
import { ThemeProvider } from "next-themes";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/portfolio">
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/verve" element={<Verve />} />
          <Route path="/spotify" element={<Spotify />} />
          <Route path="/figma" element={<Figma />} />
          <Route path="/notion" element={<Notion />} />
          <Route path="/explorations" element={<Explorations />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/courses/:slug" element={<EntryPage kind="course" />} />
          <Route path="/projects/:slug" element={<EntryPage kind="project" />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </ThemeProvider>
);

export default App;
