import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Cog, Factory, Lightbulb, Power, Gauge } from "lucide-react";
import heroImage from "@/assets/eletrica-automacao-hero.jpg";

export default function EletricaAutomacao() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative pt-20 pb-12 px-4 bg-cover bg-center bg-no-repeat"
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
          <h2 className="text-3xl font-bold text-center mb-12">Serviços Elétricos e Automação</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Instalações Elétricas</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Instalações elétricas industriais conforme normas NR-10 e ABNT.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Factory className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Automação Industrial</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Sistemas de automação para otimização de processos industriais.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Cog className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Painéis de Controle</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Desenvolvimento de painéis elétricos e sistemas de controle.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Power className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Sistemas de Energia</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Geradores, no-breaks e sistemas de energia ininterrupta.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Lightbulb className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Iluminação Industrial</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Projetos de iluminação eficiente para ambientes industriais.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Gauge className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Instrumentação</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Sistemas de medição e controle de processos industriais.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Modernize sua infraestrutura elétrica
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Tenha uma instalação elétrica segura e automatizada para aumentar a produtividade.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Solicitar Orçamento
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Fale Conosco
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}