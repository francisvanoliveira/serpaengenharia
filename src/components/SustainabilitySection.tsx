import { Button } from "@/components/ui/button";
import { Leaf, Award, Shield, Zap } from "lucide-react";

const commitments = [
  {
    icon: Leaf,
    title: "Energia Limpa",
    description: "Projetos focados em eficiência energética e sustentabilidade"
  },
  {
    icon: Award,
    title: "Certificações",
    description: "Conformidade com NR10, ISO e demais regulamentações"
  },
  {
    icon: Shield,
    title: "Segurança",
    description: "Proteção total de dados e infraestrutura corporativa"
  },
  {
    icon: Zap,
    title: "Redução de Custos",
    description: "Otimização que resulta em economia para sua empresa"
  }
];

export const SustainabilitySection = () => {
  return (
    <section className="py-20 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="bg-card rounded-2xl p-12 shadow-card border-l-4 border-accent">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-6">
              Sustentabilidade e Responsabilidade Social
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Nosso compromisso vai além da tecnologia. Trabalhamos com responsabilidade ambiental 
              e social, sempre buscando soluções que beneficiem o meio ambiente e a sociedade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {commitments.map((commitment, index) => (
              <div key={index} className="text-center">
                <div className="text-accent mb-4 flex justify-center">
                  <commitment.icon size={40} />
                </div>
                
                <h3 className="text-lg font-semibold text-card-foreground mb-3">
                  {commitment.title}
                </h3>
                
                <p className="text-sm text-muted-foreground">
                  {commitment.description}
                </p>
              </div>
            ))}
          </div>

          {/* <div className="text-center">
            <Button className="bg-accent hover:bg-accent-light text-accent-foreground">
              Saiba mais sobre nossas práticas sustentáveis
            </Button>
          </div> */}
        </div>
      </div>
    </section>
  );
};