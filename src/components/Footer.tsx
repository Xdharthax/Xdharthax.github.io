import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo-ust.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer id="contacto" className="hero-gradient text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo and description */}
          <div className="space-y-4">
            <img 
              src={logo} 
              alt="Universidad Santo Tomás" 
              className="h-16 w-auto brightness-0 invert"
            />
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Más de 30 años formando profesionales de excelencia para Chile y el mundo.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/inscripcion" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  Inscripción 2026
                </Link>
              </li>
              <li>
                <a href="#carreras" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  Carreras
                </a>
              </li>
              <li>
                <a href="#beneficios" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  Beneficios
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  Becas y Financiamiento
                </a>
              </li>
            </ul>
          </div>

          {/* Sedes */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Nuestras Sedes</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>Santiago Centro</li>
              <li>Viña del Mar</li>
              <li>Concepción</li>
              <li>Temuco</li>
              <li>Puerto Montt</li>
              <li>+ 15 sedes más</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/80">
                  Av. Ejército 146, Santiago, Chile
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">600 600 600</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">admision@santotomas.cl</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © 2024 Universidad Santo Tomás. Todos los derechos reservados. Portal de Inscripciones 2026.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
