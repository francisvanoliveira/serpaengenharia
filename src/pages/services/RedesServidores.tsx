import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Network, Server, Cable, Router, Database, Globe } from "lucide-react";
import heroImage from "@/assets/redes-servidores-hero.jpg";

const whatsappUrl = "https://wa.me/5592993450422?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Gostaria%20de%20receber%20informa%C3%A7%C3%B5es%20detalhadas%20e%20um%20or%C3%A7amento%20dos%20servi%C3%A7os%20oferecidos%20pela%20Serpa%20Engenharia.";

export default function RedesServidores() {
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
              Infraestrutura de Redes e Servidores
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Conectividade robusta e servidores de alta performance para sua empresa crescer
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Soluções em Redes e Servidores</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Cable className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Cabeamento Estruturado</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Instalação de cabeamento de rede estruturado categoria 5e, 6 e 6A.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Network className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Configuração de Redes</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Setup completo de redes locais (LAN) e redes sem fio (Wi-Fi).</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Server className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Servidores Dedicados</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Instalação e configuração de servidores físicos e virtuais.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Router className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Roteadores e Switches</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Configuração avançada de equipamentos de rede empresariais.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Database className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Virtualização</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Implementação de ambientes virtualizados para otimização de recursos.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Globe className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Conectividade Internet</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Otimização de conexões de internet e links dedicados.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Modernize sua infraestrutura de rede
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Tenha uma rede eficiente e confiável que cresce junto com sua empresa.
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