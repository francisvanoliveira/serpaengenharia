import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Ruler, ClipboardCheck, Award, Building, Search } from "lucide-react";
import heroImage from "@/assets/projetos-laudos-hero.jpg";

export default function ProjetosLaudos() {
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
              Projetos Técnicos e Documentação
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Projetos especializados e laudos técnicos em conformidade com normas regulamentadoras
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Projetos e Laudos Especializados</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Building className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Projetos Elétricos</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Projetos de instalações elétricas residenciais, comerciais e industriais.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Ruler className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Projetos de Cabeamento</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Projetos de infraestrutura de rede e cabeamento estruturado.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <ClipboardCheck className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Laudos NR-10</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Laudos técnicos para conformidade com a norma NR-10.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Search className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Inspeções Técnicas</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Inspeções detalhadas de instalações elétricas e de rede.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Award className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Certificações</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Emissão de certificados de conformidade e adequação técnica.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <FileText className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Documentação Técnica</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Elaboração completa de documentação técnica especializada.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Garanta a conformidade da sua empresa
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Tenha projetos bem elaborados e laudos técnicos que atendem todas as normas.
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