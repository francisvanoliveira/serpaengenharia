import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter,
  Phone,
  Mail,
  MapPin
} from "lucide-react";
import logo from "@/assets/Serpaengenharia.png";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <a href="/" className="flex items-center">
              <img src={logo} alt="Serpa Engenharia" className="h-15 w-auto" />
            </a>
            <p className="text-primary-foreground/80 leading-relaxed">
              Soluções completas em tecnologia e engenharia elétrica industrial.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Links Rápidos</h4>
            <nav className="space-y-2">
              <a href="/servicos" className="block text-primary-foreground/80 hover:text-accent-light transition-colors">
                Serviços
              </a>
              <a href="/sobre" className="block text-primary-foreground/80 hover:text-accent-light transition-colors">
                Sobre Nós
              </a>
              <a href="/contato" className="block text-primary-foreground/80 hover:text-accent-light transition-colors">
                Contato
              </a>
              <a href="/contato" className="block text-primary-foreground/80 hover:text-accent-light transition-colors">
                Serpa Rastreamento
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone size={16} className="mr-3 text-accent-light" />
                <span className="text-primary-foreground/80">(92) 99345-0422</span>
              </div>
              <div className="flex items-center">
                <Phone size={16} className="mr-3 text-accent-light" />
                <span className="text-primary-foreground/80">(92) 99494-8484</span>
              </div>
              <div className="flex items-center">
                <Mail size={16} className="mr-3 text-accent-light" />
                <span className="text-primary-foreground/80">serpadean@gmail.com</span>
              </div>
              <div className="flex items-start">
                <MapPin size={16} className="mr-3 text-accent-light mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Rua albano melo, 179, Shangrila 3, Parque 10 de Novembro<br/>
                  Manaus - AM
                </span>
              </div>
            </div>
          </div>

          {/* Certifications & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Certificações</h4>
            <div className="space-y-2 text-primary-foreground/80 text-sm">
              <div>✓ NR10 - Segurança em instalações elétricas</div>
              <div>✓ ISO 9001 - Gestão da qualidade</div>
              <div>✓ CREA - Conselho de engenharia</div>
            </div>
            
            <div className="pt-4">
              <h5 className="text-sm font-semibold mb-3">Siga-nos</h5>
              <div className="flex space-x-4">
                <a href="#" className="text-primary-foreground/80 hover:text-accent-light transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-primary-foreground/80 hover:text-accent-light transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-primary-foreground/80 hover:text-accent-light transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="text-primary-foreground/80 hover:text-accent-light transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-primary-light/30 my-8" />

        <div className="text-center text-primary-foreground/60 text-sm">
          <p>&copy; 2026 Serpa Engenharia. Todos os direitos reservados | Desenvolvido por <a href="https://elevatesites.com.br/" target="_blank" rel="noopener noreferrer" className="hover:text-accent-light transition-colors">ElevateSites</a></p>
        </div>
      </div>
    </footer>
  );
};