import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center text-primary-foreground max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Pronto para otimizar sua infraestrutura de TI e elétrica?
          </h2>
          
          <p className="text-xl mb-12 text-primary-foreground/90">
            Entre em contato conosco e descubra como nossas soluções podem 
            transformar a eficiência e segurança da sua empresa.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg"
              className="bg-gradient-cta hover:bg-gradient-cta-hover text-white px-8 py-4 text-lg font-semibold shadow-glow"
            >
              <Phone className="mr-2" size={20} />
              Solicitar orçamento
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold"
            >
              <MessageCircle className="mr-2" size={20} />
              WhatsApp
            </Button>
          </div>

          <div className="mt-12 text-sm text-primary-foreground/70">
            <p>Atendimento em todo o Brasil • Suporte 24/7 • Orçamento gratuito</p>
          </div>
        </div>
      </div>
    </section>
  );
};