import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/Serpaengenharia.png";

const services = [
  { title: "TI & Suporte", href: "/servicos/ti-suporte" },
  { title: "Redes & Servidores", href: "/servicos/redes-servidores" },
  { title: "Segurança (TI e CFTV)", href: "/servicos/seguranca" },
  { title: "Gestão & Monitoramento", href: "/servicos/gestao-monitoramento" },
  { title: "Elétrica & Automação", href: "/servicos/eletrica-automacao" },
  { title: "Projetos & Laudos", href: "/servicos/projetos-laudos" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-primary-light">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img src={logo} alt="Serpa Engenharia" className="h-12 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="/" className="text-primary-foreground hover:text-accent-light transition-colors">
              Início
            </a>
            <a href="/sobre" className="text-primary-foreground hover:text-accent-light transition-colors">
              Sobre
            </a>
            
            {/* Services Dropdown */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-primary-foreground hover:text-accent-light">
                    Serviços
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-96 gap-3 p-4">
                      {services.map((service) => (
                        <NavigationMenuLink
                          key={service.href}
                          href={service.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">{service.title}</div>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <a href="/contato" className="text-primary-foreground hover:text-accent-light transition-colors">
              Contato
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button variant="secondary" className="bg-accent hover:bg-accent-light text-accent-foreground">
              Solicitar Orçamento
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-primary-light">
            <nav className="flex flex-col space-y-4">
              <a href="/" className="text-primary-foreground hover:text-accent-light transition-colors">
                Início
              </a>
              <a href="/sobre" className="text-primary-foreground hover:text-accent-light transition-colors">
                Sobre
              </a>
              <div className="space-y-2">
                <span className="text-primary-foreground font-medium">Serviços:</span>
                {services.map((service) => (
                  <a
                    key={service.href}
                    href={service.href}
                    className="block pl-4 text-sm text-primary-foreground hover:text-accent-light transition-colors"
                  >
                    {service.title}
                  </a>
                ))}
              </div>
              <a href="/contato" className="text-primary-foreground hover:text-accent-light transition-colors">
                Contato
              </a>
              <Button variant="secondary" className="bg-accent hover:bg-accent-light text-accent-foreground w-full mt-4">
                Solicitar Orçamento
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};