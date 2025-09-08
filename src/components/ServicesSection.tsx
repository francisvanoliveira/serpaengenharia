import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  Computer,
  Network, 
  Shield,
  MonitorSpeaker,
  Zap,
  FileCheck
} from "lucide-react";

const services = [
  {
    icon: Computer,
    title: "TI & Suporte",
    description: "Manutenção de computadores, suporte técnico e consultoria em tecnologia da informação.",
    href: "/servicos/ti-suporte"
  },
  {
    icon: Network,
    title: "Redes & Servidores", 
    description: "Cabeamento estruturado, configuração de servidores e infraestrutura de redes.",
    href: "/servicos/redes-servidores"
  },
  {
    icon: Shield,
    title: "Segurança (TI e CFTV)",
    description: "Sistemas de segurança digital, CFTV e proteção de dados corporativos.",
    href: "/servicos/seguranca"
  },
  {
    icon: MonitorSpeaker,
    title: "Gestão & Monitoramento de TI",
    description: "Monitoramento 24/7, gestão de ativos e otimização de performance.",
    href: "/servicos/gestao-monitoramento"
  },
  {
    icon: Zap,
    title: "Elétrica & Automação Industrial",
    description: "Projetos elétricos industriais, automação e conformidade com NR10.",
    href: "/servicos/eletrica-automacao"
  },
  {
    icon: FileCheck,
    title: "Projetos & Laudos Técnicos", 
    description: "Elaboração de projetos técnicos, laudos e certificações regulamentares.",
    href: "/servicos/projetos-laudos"
  }
];

export const ServicesSection = () => {
  return (
    <section className="py-20 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-6">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Soluções completas em tecnologia e engenharia para impulsionar seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={cn(
                "group relative bg-card rounded-xl p-8 shadow-card hover:shadow-card-hover flex flex-col",
                "transition-all duration-300 hover:-translate-y-2 border border-border/50"
              )}
            >
              <div className="text-accent mb-6">
                <service.icon size={48} />
              </div>
              
              <h3 className="text-xl font-semibold text-card-foreground mb-4">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                {service.description}
              </p>
              
              <a href={service.href}>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300"
                >
                  Saiba mais
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};