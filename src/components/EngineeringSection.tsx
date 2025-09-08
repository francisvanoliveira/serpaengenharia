import { Button } from "@/components/ui/button";

export const EngineeringSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-primary mb-8">
              Integramos engenharia e tecnologia para soluções completas
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Nossa experiência combina conhecimento técnico avançado com inovação 
                tecnológica, oferecendo soluções integradas que atendem às demandas 
                mais complexas do mercado.
              </p>
              
              <p>
                Desde o projeto até a implementação, garantimos qualidade, segurança 
                e eficiência em cada etapa, sempre alinhados com as melhores práticas 
                da engenharia moderna.
              </p>
              
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Projetos personalizados para cada necessidade
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Equipe certificada e experiente
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Suporte técnico 24/7
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  Conformidade com normas técnicas
                </li>
              </ul>
            </div>

            {/* <div className="mt-8">
              <Button className="bg-gradient-cta hover:bg-gradient-cta-hover text-white" size="lg">
                Conhecer nossos diferenciais
              </Button>
            </div> */}
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-hero shadow-card-hover flex items-center justify-center">
              <div className="text-center text-primary-foreground p-8">
                <h3 className="text-3xl font-bold mb-4">Foco em Credibilidade</h3>
                <p className="text-lg mb-6">Confiança e qualidade em cada projeto</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-primary-foreground/10 rounded-lg p-4">
                    <div className="font-bold text-lg">100+</div>
                    <div>Projetos</div>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-lg p-4">
                    <div className="font-bold text-lg">24/7</div>
                    <div>Suporte</div>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-lg p-4">
                    <div className="font-bold text-lg">100%</div>
                    <div>Certificado</div>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-lg p-4">
                    <div className="font-bold text-lg">NR10</div>
                    <div>Compliance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};