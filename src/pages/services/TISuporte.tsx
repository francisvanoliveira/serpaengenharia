import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Monitor, HardDrive, Wrench, Clock, Shield, CheckCircle } from "lucide-react";
import heroImage from "@/assets/ti-suporte-hero.jpg";

const whatsappUrl = "https://wa.me/5592993450422?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Gostaria%20de%20receber%20informa%C3%A7%C3%B5es%20detalhadas%20e%20um%20or%C3%A7amento%20dos%20servi%C3%A7os%20oferecidos%20pela%20Serpa%20Engenharia.";

export default function TISuporte() {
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
              Suporte Técnico Especializado
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Mantenha sua infraestrutura de TI funcionando perfeitamente com nosso suporte técnico 24/7
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Nossos Serviços de TI</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Monitor className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Manutenção de Computadores</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Manutenção preventiva e corretiva de desktops, notebooks e workstations.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <HardDrive className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Backup e Recuperação</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Sistemas de backup automatizados e recuperação de dados perdidos.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Wrench className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Suporte Remoto</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Atendimento técnico à distância para resolução rápida de problemas.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Suporte 24/7</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Atendimento técnico disponível 24 horas por dia, 7 dias por semana.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Antivírus Corporativo</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Implementação e gerenciamento de soluções antivírus empresariais.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CheckCircle className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Consultoria em TI</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Análise e planejamento estratégico de infraestrutura tecnológica.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Precisa de suporte técnico especializado?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Entre em contato conosco e receba um diagnóstico gratuito da sua infraestrutura de TI.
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