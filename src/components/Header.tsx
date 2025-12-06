import { useState } from "react";
import { Menu, X, User, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-ust.png";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="hero-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="hidden md:flex items-center gap-6">
              <a href="tel:+56600600600" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Phone className="h-4 w-4" />
                <span>600 600 600</span>
              </a>
              <a href="mailto:admision@santotomas.cl" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Mail className="h-4 w-4" />
                <span>admision@santotomas.cl</span>
              </a>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <Link to="/inscripcion">
                <Button variant="hero" size="sm">
                  <User className="h-4 w-4" />
                  Inscríbete Ahora
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="Universidad Santo Tomás" 
                className="h-14 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link 
                to="/" 
                className="text-foreground font-medium hover:text-primary transition-colors"
              >
                Inicio
              </Link>
              <Link 
                to="/inscripcion" 
                className="text-foreground font-medium hover:text-primary transition-colors"
              >
                Inscripción
              </Link>
              <a 
                href="#carreras" 
                className="text-foreground font-medium hover:text-primary transition-colors"
              >
                Carreras
              </a>
              <a 
                href="#beneficios" 
                className="text-foreground font-medium hover:text-primary transition-colors"
              >
                Beneficios
              </a>
              <a 
                href="#contacto" 
                className="text-foreground font-medium hover:text-primary transition-colors"
              >
                Contacto
              </a>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link to="/inscripcion">
                <Button size="lg">
                  Postula 2026
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-border animate-fade-in">
              <div className="flex flex-col gap-4">
                <Link 
                  to="/" 
                  className="text-foreground font-medium hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Inicio
                </Link>
                <Link 
                  to="/inscripcion" 
                  className="text-foreground font-medium hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Inscripción
                </Link>
                <a 
                  href="#carreras" 
                  className="text-foreground font-medium hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Carreras
                </a>
                <a 
                  href="#beneficios" 
                  className="text-foreground font-medium hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Beneficios
                </a>
                <a 
                  href="#contacto" 
                  className="text-foreground font-medium hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contacto
                </a>
                <Link to="/inscripcion" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full mt-2">
                    Postula 2026
                  </Button>
                </Link>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
