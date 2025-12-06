import { ArrowRight, GraduationCap, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative hero-gradient overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm border border-primary-foreground/30 rounded-full px-4 py-2 mb-8 animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-foreground"></span>
            </span>
            <span className="text-primary-foreground text-sm font-medium">
              Inscripciones Abiertas 2026
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-up stagger-1 text-balance">
            Tu Futuro Comienza en
            <span className="block mt-2">Santo Tomás</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto animate-fade-up stagger-2 text-balance">
            Más de 30 años formando profesionales de excelencia. 
            Inscríbete ahora y sé parte de nuestra comunidad educativa.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up stagger-3">
            <Link to="/inscripcion">
              <Button variant="hero" size="xl" className="w-full sm:w-auto">
                Inscríbete Ahora
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <a href="#carreras">
              <Button variant="heroOutline" size="xl" className="w-full sm:w-auto">
                Ver Carreras
              </Button>
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto animate-fade-up stagger-4">
          <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-6 text-center">
            <GraduationCap className="h-10 w-10 text-primary-foreground mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary-foreground mb-1">50+</div>
            <div className="text-primary-foreground/80 text-sm">Carreras Disponibles</div>
          </div>
          <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-6 text-center">
            <Users className="h-10 w-10 text-primary-foreground mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary-foreground mb-1">100K+</div>
            <div className="text-primary-foreground/80 text-sm">Estudiantes Egresados</div>
          </div>
          <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-6 text-center">
            <Award className="h-10 w-10 text-primary-foreground mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary-foreground mb-1">30+</div>
            <div className="text-primary-foreground/80 text-sm">Años de Experiencia</div>
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path 
            d="M0 50L60 45.8C120 41.7 240 33.3 360 37.5C480 41.7 600 58.3 720 62.5C840 66.7 960 58.3 1080 50C1200 41.7 1320 33.3 1380 29.2L1440 25V100H1380C1320 100 1200 100 1080 100C960 100 840 100 720 100C600 100 480 100 360 100C240 100 120 100 60 100H0V50Z" 
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
