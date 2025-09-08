import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Monitor, Settings, AlertCircle, TrendingUp, Activity } from "lucide-react";
import heroImage from "@/assets/gestao-monitoramento-hero.jpg";

const whatsappUrl = "https://wa.me/5592993450422?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Gostaria%20de%20receber%20informa%C3%A7%C3%B5es%20detalhadas%20e%20um%20or%C3%A7amento%20dos%20servi%C3%A7os%20oferecidos%20pela%20Serpa%20Engenharia.";

export default function GestaoMonitoramento() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative pt-32 pb-20 px-4 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Gestão Inteligente da Sua TI
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Monitore e otimize sua infraestrutura com dashboards avançados e alertas proativos
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Soluções de Gestão e Monitoramento</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Monitor className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Monitoramento de Rede</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Monitoramento em tempo real de todos os dispositivos da rede.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Relatórios Gerenciais</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Dashboards e relatórios detalhados sobre performance de TI.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Settings className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Gerenciamento Remoto</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Administração remota de servidores e equipamentos de rede.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <AlertCircle className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Alertas Proativos</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Sistema de alertas para identificar problemas antes que ocorram.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Análise de Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Análise detalhada de performance e capacidade dos sistemas.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Activity className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Monitoramento 24/7</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Vigilância contínua da infraestrutura com equipe especializada.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Tenha controle total da sua TI
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Monitore, analise e otimize sua infraestrutura com nossas soluções avançadas.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full">
              <Button size="lg" variant="outline-white">
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}