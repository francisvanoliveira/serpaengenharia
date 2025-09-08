import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Camera, Lock, Eye, AlertTriangle, UserCheck } from "lucide-react";
import heroImage from "@/assets/seguranca-hero.jpg";

const whatsappUrl = "https://wa.me/5592993450422?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Gostaria%20de%20receber%20informa%C3%A7%C3%B5es%20detalhadas%20e%20um%20or%C3%A7amento%20dos%20servi%C3%A7os%20oferecidos%20pela%20Serpa%20Engenharia.";

export default function Seguranca() {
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
              Segurança Digital e Física Integrada
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Proteja seu negócio com soluções completas de segurança em TI e CFTV
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Soluções de Segurança</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Camera className="h-12 w-12 text-primary mb-4" />
                <CardTitle>CFTV Digital</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Sistemas de circuito fechado de TV com câmeras HD e gravação digital.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Firewall Corporativo</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Implementação de firewalls avançados para proteção de rede.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Lock className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Controle de Acesso</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Sistemas biométricos e por cartão para controle de entrada.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Eye className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Monitoramento 24h</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Monitoramento remoto contínuo de sistemas de segurança.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <AlertTriangle className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Alarmes Inteligentes</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Sistemas de alarme com notificações em tempo real.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <UserCheck className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Segurança da Informação</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Políticas e ferramentas de proteção de dados empresariais.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Proteja sua empresa com segurança total
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Combine segurança física e digital para uma proteção completa do seu negócio.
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