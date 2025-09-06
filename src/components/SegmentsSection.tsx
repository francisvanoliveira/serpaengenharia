import { Button } from "@/components/ui/button";
import { 
  Building2, 
  ShoppingCart, 
  Factory, 
  Heart, 
  Radio,
  ArrowRight 
} from "lucide-react";

const segments = [
  {
    icon: Building2,
    title: "Corporativo",
    description: "Soluções para empresas e escritórios"
  },
  {
    icon: ShoppingCart,
    title: "Varejo",
    description: "Tecnologia para comércio e vendas"
  },
  {
    icon: Factory,
    title: "Indústrias",
    description: "Automação e elétrica industrial"
  },
  {
    icon: Heart,
    title: "Saúde",
    description: "Infraestrutura para área médica"
  },
  {
    icon: Radio,
    title: "Telecom",
    description: "Telecomunicações e conectividade"
  }
];

export const SegmentsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-6">
            Segmentos Atendidos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Atendemos diversos setores com soluções especializadas e personalizadas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {segments.map((segment, index) => (
            <div 
              key={index}
              className="group text-center cursor-pointer"
            >
              <div className="bg-card rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 border border-border/50">
                <div className="text-accent mb-4 flex justify-center">
                  <segment.icon size={48} />
                </div>
                
                <h3 className="text-lg font-semibold text-card-foreground mb-3">
                  {segment.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4">
                  {segment.description}
                </p>

                <div className="flex justify-center">
                  <ArrowRight 
                    size={20} 
                    className="text-accent group-hover:translate-x-1 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Ver todos os casos
          </Button>
        </div>
      </div>
    </section>
  );
};