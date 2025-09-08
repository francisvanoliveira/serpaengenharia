import { Button } from "@/components/ui/button";

export const CTASection = () => {
  const whatsappUrl = "https://wa.me/5592993450422?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Gostaria%20de%20receber%20informa%C3%A7%C3%B5es%20detalhadas%20e%20um%20or%C3%A7amento%20dos%20servi%C3%A7os%20oferecidos%20pela%20Serpa%20Engenharia.";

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
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-gradient-cta hover:bg-gradient-cta-hover text-white px-8 py-4 text-lg font-semibold shadow-glow"
              >
                WhatsApp
              </Button>
            </a>
          </div>

          <div className="mt-12 text-sm text-primary-foreground/70">
            <p>Atendimento em toda Manaus • Suporte 24/7 • Faça o seu Orçamento</p>
          </div>
        </div>
      </div>
    </section>
  );
};