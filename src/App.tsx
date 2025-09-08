import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import TISuporte from "./pages/services/TISuporte";
import RedesServidores from "./pages/services/RedesServidores";
import Seguranca from "./pages/services/Seguranca";
import GestaoMonitoramento from "./pages/services/GestaoMonitoramento";
import EletricaAutomacao from "./pages/services/EletricaAutomacao";
import ProjetosLaudos from "./pages/services/ProjetosLaudos";
import ServicosPage from "./pages/Servicos";
import ContatoPage from "./pages/Contato";
import SobrePage from "./pages/Sobre"; // Adicionando a importação da página Sobre

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/sobre" element={<SobrePage />} /> {/* Adicionando a rota para a página Sobre */}
          <Route path="/servicos" element={<ServicosPage />} />
          <Route path="/servicos/ti-suporte" element={<TISuporte />} />
          <Route path="/servicos/redes-servidores" element={<RedesServidores />} />
          <Route path="/servicos/seguranca" element={<Seguranca />} />
          <Route path="/servicos/gestao-monitoramento" element={<GestaoMonitoramento />} />
          <Route path="/servicos/eletrica-automacao" element={<EletricaAutomacao />} />
          <Route path="/servicos/projetos-laudos" element={<ProjetosLaudos />} />
          <Route path="/contato" element={<ContatoPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
