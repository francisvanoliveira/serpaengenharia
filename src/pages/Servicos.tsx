import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServicesSection } from "@/components/ServicesSection";
import heroImage from "@/assets/hero-tech.jpg";

const Hero = () => (
  <div
    className="relative bg-cover bg-center bg-no-repeat py-24 px-4 text-center text-white"
    style={{ backgroundImage: `url(${heroImage})` }}
  >
    <div className="absolute inset-0 bg-black/60" />
    <div className="relative">
      <h1 className="text-4xl font-bold md:text-5xl">Serviços Serpa Engenharia</h1>
      <p className="mt-4 text-lg md:text-xl">Soluções Tecnológicas</p>
    </div>
  </div>
);

export default function ServicosPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <div>
        <ServicesSection />
      </div>
      <Footer />
    </div>
  );
}
