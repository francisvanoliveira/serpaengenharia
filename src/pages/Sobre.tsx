import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroImage from "@/assets/hero-tech.jpg";

const Hero = () => (
  <div
    className="relative bg-cover bg-center bg-no-repeat py-24 px-4 text-center text-white"
    style={{ backgroundImage: `url(${heroImage})` }}
  >
    <div className="absolute inset-0 bg-black/60" />
    <div className="relative">
      <h1 className="text-4xl font-bold md:text-5xl">Sobre Nós</h1>
      <p className="mt-4 text-lg md:text-xl">
        Transformando infraestrutura em resultados.
      </p>
    </div>
  </div>
);

const SobrePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <main className="py-16 px-4">
        <div className="container mx-auto max-w-4xl space-y-12">
          <section>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A SERPA Engenharia e Tecnologia é especialista em soluções de TI, elétrica e automação industrial em Manaus e em todo o Brasil. Nosso propósito é transformar infraestrutura em resultados, oferecendo serviços que unem confiabilidade, inovação e segurança para empresas de pequeno, médio e grande porte.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-6">Nossa Atuação</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>Com uma equipe técnica altamente qualificada, atendemos empresas de diferentes setores, integrando engenharia elétrica e tecnologia da informação em um portfólio completo:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Serviços de TI Corporativo:</strong> manutenção de computadores, suporte remoto e presencial, servidores Windows e Linux, backup, virtualização e segurança da informação.</li>
                <li><strong>Redes e Conectividade:</strong> cabeamento estruturado, montagem de racks, redes corporativas com Mikrotik e Ubiquiti, balanceamento de carga e alta disponibilidade.</li>
                <li><strong>Engenharia Elétrica e Industrial:</strong> instalações prediais e industriais, automação de processos, montagem de subestações, projetos de SPDA, laudos técnicos e medições termográficas.</li>
                <li><strong>Segurança Eletrônica em Manaus:</strong> instalação e manutenção de câmeras de segurança, CFTV e monitoramento remoto.</li>
                <li><strong>Projetos e Consultoria:</strong> elaboração de projetos personalizados, laudos técnicos conforme normas NR10 e soluções sob medida para cada cliente.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-6">Nossos Diferenciais</h2>
            <p className="mb-4 text-muted-foreground">
              Mais do que prestar serviços, a SERPA se posiciona como parceira estratégica, garantindo que cada projeto contribua para a continuidade e o crescimento do negócio dos nossos clientes.
            </p>
            <p className="text-muted-foreground mb-6">Nosso trabalho é guiado por três pilares fundamentais:</p>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="p-6 bg-muted/20 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Qualidade</h3>
                <p className="text-sm text-muted-foreground">Execução de projetos seguindo as normas técnicas e regulatórias do setor.</p>
              </div>
              <div className="p-6 bg-muted/20 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Inovação</h3>
                <p className="text-sm text-muted-foreground">Integração entre engenharia elétrica e TI, entregando soluções modernas, seguras e escaláveis.</p>
              </div>
              <div className="p-6 bg-muted/20 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Sustentabilidade</h3>
                <p className="text-sm text-muted-foreground">Foco em eficiência energética, redução de custos operacionais e práticas alinhadas à responsabilidade socioambiental.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-6">Nosso Compromisso</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Na SERPA Engenharia em Manaus, acreditamos que cada projeto é uma oportunidade de gerar valor. Seja em TI, cabeamento estruturado, automação industrial ou segurança eletrônica, nosso compromisso é entregar soluções inteligentes, confiáveis e duradouras.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SobrePage;
