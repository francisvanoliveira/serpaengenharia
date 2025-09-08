import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import heroImage from "@/assets/hero-tech.jpg";

const Hero = () => (
  <div
    className="relative bg-cover bg-center bg-no-repeat py-24 px-4 text-center text-white"
    style={{ backgroundImage: `url(${heroImage})` }}
  >
    <div className="absolute inset-0 bg-black/60" />
    <div className="relative">
      <h1 className="text-4xl font-bold md:text-5xl">Entre em Contato</h1>
      <p className="mt-4 text-lg md:text-xl">
        Tem alguma dúvida ou precisa de um orçamento? Estamos prontos para ouvir você.
      </p>
    </div>
  </div>
);

const ContatoPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <main>
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input placeholder="Seu nome" />
                <Input type="email" placeholder="Seu e-mail" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input placeholder="Telefone" />
                <Input placeholder="Empresa (opcional)" />
              </div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Assunto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="orcamento">Orçamento</SelectItem>
                  <SelectItem value="informacoes">Informações</SelectItem>
                  <SelectItem value="elogios-reclamacoes">Elogios/Reclamações</SelectItem>
                  <SelectItem value="outros">Outros</SelectItem>
                </SelectContent>
              </Select>
              <Textarea placeholder="Sua mensagem" rows={6} />
              <div className="text-center">
                <Button size="lg">Enviar Mensagem</Button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContatoPage;
