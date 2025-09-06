import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Shield, GitBranch, Wrench, Bot, CheckCircle } from "lucide-react";
import heroImage from "@/assets/eletrica-automacao-hero.jpg";

export default function EletricaAutomacao() {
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
              Automação e Engenharia Elétrica
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Modernize seus processos industriais com automação inteligente e instalações seguras
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Nossos Serviços de Elétrica e Automação</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Cards */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Instalações Elétricas</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Projetos e execuções de instalações elétricas industriais e prediais.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Painéis Elétricos</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Montagem e manutenção de painéis de comando e distribuição.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <GitBranch className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Redes de Comunicação</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Implementação de redes industriais (Ethernet/IP, Profibus, etc.).</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Wrench className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Manutenção Preditiva</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Análise de falhas e manutenção para evitar paradas inesperadas.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Bot className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Projetos de Automação</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Desenvolvimento de projetos de automação para otimizar processos.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CheckCircle className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Consultoria Especializada</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Consultoria para otimização de processos e redução de custos.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Pronto para modernizar sua indústria?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Fale com um de nossos especialistas e descubra como a automação pode transformar seu negócio.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline-white">
              Solicitar Orçamento
            </Button>
            <Button size="lg" variant="outline-white">
              Fale Conosco
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
