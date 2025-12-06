import { CheckCircle2, GraduationCap, Building, Users, Award, Clock } from "lucide-react";

const beneficios = [
  {
    icon: GraduationCap,
    title: "Educación de Calidad",
    description: "Programas acreditados y docentes de excelencia comprometidos con tu formación profesional.",
  },
  {
    icon: Building,
    title: "Infraestructura Moderna",
    description: "Campus equipados con tecnología de punta, laboratorios y espacios de estudio.",
  },
  {
    icon: Users,
    title: "Comunidad Activa",
    description: "Forma parte de una comunidad estudiantil vibrante con actividades deportivas y culturales.",
  },
  {
    icon: Award,
    title: "Becas y Beneficios",
    description: "Accede a múltiples opciones de financiamiento y becas para tu educación.",
  },
  {
    icon: Clock,
    title: "Horarios Flexibles",
    description: "Programas vespertinos y online para que compatibilices estudio y trabajo.",
  },
  {
    icon: CheckCircle2,
    title: "Empleabilidad",
    description: "Alto índice de inserción laboral gracias a convenios con empresas líderes.",
  },
];

const Beneficios = () => {
  return (
    <section id="beneficios" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿Por qué elegir Santo Tomás?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Somos una institución comprometida con tu desarrollo profesional y personal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beneficios.map((beneficio, index) => (
            <div 
              key={beneficio.title}
              className="flex gap-4 p-6 bg-card rounded-2xl card-shadow hover:card-shadow-hover transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <beneficio.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {beneficio.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {beneficio.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Beneficios;
