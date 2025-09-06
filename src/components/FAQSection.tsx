import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quais serviços de TI vocês oferecem?",
    answer: "Oferecemos suporte técnico completo, manutenção de computadores, configuração de redes, instalação de softwares, backup de dados e consultoria em tecnologia da informação para empresas de todos os portes."
  },
  {
    question: "Vocês fazem instalação elétrica industrial em todo o Brasil?", 
    answer: "Sim, atendemos todo o território nacional com projetos elétricos industriais. Nossa equipe é certificada em NR10 e tem experiência em automação industrial, painéis elétricos e laudos técnicos."
  },
  {
    question: "Como funciona o suporte remoto?",
    answer: "Nosso suporte remoto funciona 24/7 através de ferramentas seguras de acesso. Conseguimos resolver a maioria dos problemas remotamente, oferecendo agilidade e redução de custos para nossos clientes."
  },
  {
    question: "Oferecem contrato de manutenção preventiva?",
    answer: "Sim, oferecemos contratos personalizados de manutenção preventiva para TI e elétrica. Isso inclui visitas regulares, monitoramento de equipamentos e relatórios de performance, garantindo maior estabilidade e vida útil dos sistemas."
  },
  {
    question: "Quais certificações a empresa possui?",
    answer: "Possuímos certificações em NR10 para trabalhos em instalações elétricas, além de parcerias com fabricantes de equipamentos de TI. Nossa equipe está sempre atualizada com as normas técnicas e regulamentações do setor."
  },
  {
    question: "Qual o prazo médio para execução de projetos?",
    answer: "O prazo varia conforme a complexidade do projeto. Projetos simples de TI podem ser executados em 1-3 dias, enquanto projetos elétricos industriais complexos podem levar de 2-8 semanas. Sempre fornecemos cronograma detalhado na proposta."
  }
];

export const FAQSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-6">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-muted-foreground">
              Tire suas dúvidas sobre nossos serviços e processos
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card rounded-lg border border-border/50 px-6"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-card-foreground hover:text-accent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};