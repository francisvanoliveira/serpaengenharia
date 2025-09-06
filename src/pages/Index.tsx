import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";  
import { ServicesSection } from "@/components/ServicesSection";
import { EngineeringSection } from "@/components/EngineeringSection";
import { SegmentsSection } from "@/components/SegmentsSection";
import { SustainabilitySection } from "@/components/SustainabilitySection";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <EngineeringSection />
      <SegmentsSection />
      <SustainabilitySection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
