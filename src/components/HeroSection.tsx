import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-tech.jpg";

export const HeroSection = () => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(21, 59, 124, 0.9) 0%, rgba(21, 59, 124, 0.7) 50%, rgba(0, 119, 153, 0.8) 100%), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Geometric overlay elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-accent-light/30 rotate-45"></div>
        <div className="absolute bottom-32 right-16 w-24 h-24 bg-accent-light/20 rounded-full"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-primary-glow/40 rotate-12"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground pt-20 md:pt-0">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Soluções em{" "}
            <span className="text-accent-light">TI, Redes</span>
            {" "}e{" "}
            <span className="text-accent-light">Elétrica Industrial</span>
            {" "}para sua empresa
          </h1>
          
          <h2 className="text-xl md:text-2xl mb-12 text-primary-foreground/90 leading-relaxed max-w-3xl mx-auto">
            Manutenção de computadores, cabeamento estruturado, automação e segurança corporativa — tudo em um só lugar.
          </h2>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="/servicos">
              <Button 
                size="lg"
                className="bg-gradient-cta hover:bg-gradient-cta-hover text-white px-8 py-4 text-lg font-semibold shadow-glow"
              >
                Conheça nossos serviços
              </Button>
            </a>
            
            <a href="/contato">
              <Button 
                variant="outline-white" 
                size="lg"
                className="px-8 py-4 text-lg font-semibold"
              >
                Fale conosco
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};