import { useState } from "react";
import { Briefcase, Stethoscope, Code, Building2, Scale, Palette, BookOpen, Wrench, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Semestre {
  nombre: string;
  asignaturas: string[];
}

interface CarreraDetalle {
  nombre: string;
  duracion: string;
  semestres: Semestre[];
}

interface AreaEstudio {
  icon: typeof Stethoscope;
  area: string;
  carreras: CarreraDetalle[];
  color: string;
}

const carreras: AreaEstudio[] = [
  {
    icon: Stethoscope,
    area: "Salud",
    carreras: [
      {
        nombre: "Enfermería",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Anatomía Humana", "Biología Celular", "Química General", "Introducción a la Enfermería"] },
          { nombre: "Semestre 2", asignaturas: ["Fisiología", "Microbiología", "Farmacología Básica", "Fundamentos de Enfermería"] },
          { nombre: "Semestre 3", asignaturas: ["Enfermería del Adulto I", "Semiología", "Bioética", "Salud Pública"] },
          { nombre: "Semestre 4", asignaturas: ["Enfermería del Adulto II", "Enfermería Quirúrgica", "Epidemiología", "Gestión en Salud"] },
        ]
      },
      {
        nombre: "Kinesiología",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Anatomía", "Biología", "Física Aplicada", "Introducción a la Kinesiología"] },
          { nombre: "Semestre 2", asignaturas: ["Fisiología del Ejercicio", "Biomecánica", "Evaluación Kinésica", "Primeros Auxilios"] },
          { nombre: "Semestre 3", asignaturas: ["Kinesiología Traumatológica", "Neuroanatomía", "Rehabilitación I", "Electroterapia"] },
          { nombre: "Semestre 4", asignaturas: ["Kinesiología Respiratoria", "Kinesiología Deportiva", "Rehabilitación II", "Ergonomía"] },
        ]
      },
      {
        nombre: "Nutrición y Dietética",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Bioquímica", "Anatomía", "Introducción a la Nutrición", "Química de Alimentos"] },
          { nombre: "Semestre 2", asignaturas: ["Fisiología de la Nutrición", "Microbiología de Alimentos", "Dietética I", "Evaluación Nutricional"] },
        ]
      },
      {
        nombre: "Tecnología Médica",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Anatomía", "Biología Molecular", "Química Clínica", "Fundamentos de Laboratorio"] },
          { nombre: "Semestre 2", asignaturas: ["Hematología", "Parasitología", "Inmunología", "Técnicas de Laboratorio"] },
        ]
      }
    ],
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: Code,
    area: "Tecnología",
    carreras: [
      {
        nombre: "Ingeniería en Informática",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Programación I", "Matemáticas I", "Introducción a la Computación", "Inglés Técnico I"] },
          { nombre: "Semestre 2", asignaturas: ["Programación II", "Matemáticas II", "Estructura de Datos", "Base de Datos I"] },
          { nombre: "Semestre 3", asignaturas: ["Programación Orientada a Objetos", "Algoritmos", "Redes I", "Sistemas Operativos"] },
          { nombre: "Semestre 4", asignaturas: ["Desarrollo Web", "Base de Datos II", "Redes II", "Ingeniería de Software I"] },
        ]
      },
      {
        nombre: "Analista Programador",
        duracion: "5 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Fundamentos de Programación", "Lógica Computacional", "Matemáticas Discretas", "Inglés I"] },
          { nombre: "Semestre 2", asignaturas: ["Programación Web", "Base de Datos", "Estructura de Datos", "Metodologías Ágiles"] },
          { nombre: "Semestre 3", asignaturas: ["Desarrollo Frontend", "Desarrollo Backend", "APIs REST", "Testing de Software"] },
        ]
      },
      {
        nombre: "Ingeniería en Conectividad",
        duracion: "8 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Fundamentos de Redes", "Electricidad", "Matemáticas", "Comunicación Digital"] },
          { nombre: "Semestre 2", asignaturas: ["Redes LAN", "Telecomunicaciones I", "Sistemas Operativos", "Cableado Estructurado"] },
        ]
      }
    ],
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Building2,
    area: "Ingeniería y Construcción",
    carreras: [
      {
        nombre: "Ingeniería Civil Industrial",
        duracion: "12 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Cálculo I", "Álgebra", "Física I", "Química"] },
          { nombre: "Semestre 2", asignaturas: ["Cálculo II", "Física II", "Estadística", "Economía"] },
          { nombre: "Semestre 3", asignaturas: ["Cálculo III", "Mecánica", "Termodinámica", "Contabilidad"] },
          { nombre: "Semestre 4", asignaturas: ["Investigación de Operaciones", "Gestión de Operaciones", "Finanzas", "Marketing"] },
        ]
      },
      {
        nombre: "Construcción Civil",
        duracion: "8 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Dibujo Técnico", "Matemáticas", "Materiales de Construcción", "Topografía I"] },
          { nombre: "Semestre 2", asignaturas: ["Mecánica de Suelos", "Topografía II", "Hormigón I", "Instalaciones Sanitarias"] },
        ]
      },
      {
        nombre: "Arquitectura",
        duracion: "12 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Taller de Diseño I", "Dibujo Arquitectónico", "Historia del Arte", "Geometría"] },
          { nombre: "Semestre 2", asignaturas: ["Taller de Diseño II", "Maquetería", "Urbanismo I", "Estructuras I"] },
        ]
      }
    ],
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    icon: Briefcase,
    area: "Negocios",
    carreras: [
      {
        nombre: "Ingeniería Comercial",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Microeconomía", "Matemáticas", "Contabilidad I", "Administración"] },
          { nombre: "Semestre 2", asignaturas: ["Macroeconomía", "Estadística", "Contabilidad II", "Marketing I"] },
          { nombre: "Semestre 3", asignaturas: ["Finanzas I", "Econometría", "Gestión de Personas", "Marketing II"] },
        ]
      },
      {
        nombre: "Contador Auditor",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Contabilidad Básica", "Matemáticas Financieras", "Derecho Comercial", "Economía"] },
          { nombre: "Semestre 2", asignaturas: ["Contabilidad Intermedia", "Legislación Tributaria", "Costos I", "Estadística"] },
        ]
      },
      {
        nombre: "Administración de Empresas",
        duracion: "8 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Fundamentos de Administración", "Contabilidad", "Matemáticas", "Comunicación Empresarial"] },
          { nombre: "Semestre 2", asignaturas: ["Gestión de Personas", "Marketing", "Finanzas Básicas", "Derecho Laboral"] },
        ]
      }
    ],
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    icon: Scale,
    area: "Derecho",
    carreras: [
      {
        nombre: "Derecho",
        duracion: "12 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Introducción al Derecho", "Historia del Derecho", "Derecho Romano", "Filosofía"] },
          { nombre: "Semestre 2", asignaturas: ["Derecho Civil I", "Derecho Constitucional", "Economía", "Lógica Jurídica"] },
          { nombre: "Semestre 3", asignaturas: ["Derecho Civil II", "Derecho Penal I", "Derecho Administrativo", "Derecho Procesal I"] },
          { nombre: "Semestre 4", asignaturas: ["Derecho Civil III", "Derecho Penal II", "Derecho Laboral", "Derecho Procesal II"] },
        ]
      },
      {
        nombre: "Técnico Jurídico",
        duracion: "5 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Introducción al Derecho", "Derecho Civil Básico", "Redacción Jurídica", "Computación"] },
          { nombre: "Semestre 2", asignaturas: ["Procedimientos Judiciales", "Derecho Laboral", "Gestión de Oficinas", "Archivo Legal"] },
        ]
      }
    ],
    color: "bg-red-500/10 text-red-600",
  },
  {
    icon: Palette,
    area: "Diseño y Comunicación",
    carreras: [
      {
        nombre: "Diseño Gráfico",
        duracion: "8 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Fundamentos del Diseño", "Dibujo I", "Tipografía", "Historia del Arte"] },
          { nombre: "Semestre 2", asignaturas: ["Diseño Digital", "Ilustración", "Fotografía", "Color y Composición"] },
          { nombre: "Semestre 3", asignaturas: ["Diseño Editorial", "Branding", "Diseño Web", "Motion Graphics"] },
        ]
      },
      {
        nombre: "Publicidad",
        duracion: "8 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Fundamentos de Publicidad", "Comunicación", "Creatividad", "Marketing Básico"] },
          { nombre: "Semestre 2", asignaturas: ["Redacción Publicitaria", "Producción Audiovisual", "Medios", "Comportamiento del Consumidor"] },
        ]
      },
      {
        nombre: "Periodismo",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Introducción al Periodismo", "Redacción I", "Historia de los Medios", "Actualidad Nacional"] },
          { nombre: "Semestre 2", asignaturas: ["Reportaje", "Redacción II", "Fotografía Periodística", "Radio I"] },
        ]
      }
    ],
    color: "bg-pink-500/10 text-pink-600",
  },
  {
    icon: BookOpen,
    area: "Educación",
    carreras: [
      {
        nombre: "Pedagogía en Educación Básica",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Fundamentos de la Educación", "Psicología del Desarrollo", "Lenguaje y Comunicación", "Matemáticas"] },
          { nombre: "Semestre 2", asignaturas: ["Didáctica General", "Curriculum", "Ciencias Naturales", "Ciencias Sociales"] },
          { nombre: "Semestre 3", asignaturas: ["Didáctica del Lenguaje", "Didáctica de Matemáticas", "Evaluación", "Práctica I"] },
        ]
      },
      {
        nombre: "Educación Parvularia",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Desarrollo Infantil", "Fundamentos de Educación Parvularia", "Expresión Musical", "Psicomotricidad"] },
          { nombre: "Semestre 2", asignaturas: ["Curriculum Parvulario", "Literatura Infantil", "Expresión Plástica", "Juego y Aprendizaje"] },
        ]
      },
      {
        nombre: "Pedagogía en Inglés",
        duracion: "10 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["English Grammar I", "Oral Communication I", "Phonetics", "Chilean Culture"] },
          { nombre: "Semestre 2", asignaturas: ["English Grammar II", "Oral Communication II", "Writing I", "British Literature"] },
        ]
      }
    ],
    color: "bg-yellow-500/10 text-yellow-600",
  },
  {
    icon: Wrench,
    area: "Técnico Profesional",
    carreras: [
      {
        nombre: "Técnico en Enfermería",
        duracion: "5 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Anatomía Básica", "Primeros Auxilios", "Higiene y Salud", "Técnicas de Enfermería I"] },
          { nombre: "Semestre 2", asignaturas: ["Farmacología Básica", "Técnicas de Enfermería II", "Atención al Paciente", "Ética Profesional"] },
        ]
      },
      {
        nombre: "Técnico en Administración",
        duracion: "5 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Administración Básica", "Contabilidad", "Computación", "Comunicación Empresarial"] },
          { nombre: "Semestre 2", asignaturas: ["Gestión de Recursos", "Marketing Básico", "Excel Avanzado", "Atención al Cliente"] },
        ]
      },
      {
        nombre: "Técnico en Electricidad",
        duracion: "5 semestres",
        semestres: [
          { nombre: "Semestre 1", asignaturas: ["Electricidad Básica", "Matemáticas Aplicadas", "Seguridad Industrial", "Dibujo Técnico"] },
          { nombre: "Semestre 2", asignaturas: ["Instalaciones Eléctricas", "Circuitos", "Normativa Eléctrica", "Automatización I"] },
        ]
      }
    ],
    color: "bg-slate-500/10 text-slate-600",
  },
];

const Carreras = () => {
  const [expandedArea, setExpandedArea] = useState<string | null>(null);
  const [expandedCarrera, setExpandedCarrera] = useState<string | null>(null);

  const toggleArea = (area: string) => {
    if (expandedArea === area) {
      setExpandedArea(null);
      setExpandedCarrera(null);
    } else {
      setExpandedArea(area);
      setExpandedCarrera(null);
    }
  };

  const toggleCarrera = (carreraNombre: string) => {
    setExpandedCarrera(expandedCarrera === carreraNombre ? null : carreraNombre);
  };

  return (
    <section id="carreras" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nuestras Áreas de Estudio
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubre las más de 50 carreras que tenemos para ti. Haz clic en cada área para ver la malla curricular.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {carreras.map((carrera, index) => (
            <Card 
              key={carrera.area} 
              className={`group transition-all duration-300 border-border/50 animate-fade-up cursor-pointer ${
                expandedArea === carrera.area ? 'col-span-1 md:col-span-2 lg:col-span-4 shadow-xl' : 'hover:shadow-lg hover:-translate-y-1'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader 
                className="pb-3 cursor-pointer"
                onClick={() => toggleArea(carrera.area)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${carrera.color}`}>
                      <carrera.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {carrera.area}
                    </CardTitle>
                  </div>
                  {expandedArea === carrera.area ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {expandedArea !== carrera.area ? (
                  <ul className="space-y-2">
                    {carrera.carreras.map((c) => (
                      <li key={c.nombre} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                        {c.nombre}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-4 animate-fade-in">
                    <p className="text-sm text-muted-foreground mb-4">
                      Selecciona una carrera para ver su malla curricular completa:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {carrera.carreras.map((c) => (
                        <div 
                          key={c.nombre}
                          className={`p-4 rounded-xl border transition-all duration-300 ${
                            expandedCarrera === c.nombre 
                              ? 'border-primary bg-primary/5 col-span-1 md:col-span-2 lg:col-span-3' 
                              : 'border-border/50 hover:border-primary/50 hover:bg-muted/50 cursor-pointer'
                          }`}
                          onClick={() => toggleCarrera(c.nombre)}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-foreground">{c.nombre}</h4>
                            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                              {c.duracion}
                            </span>
                          </div>
                          
                          {expandedCarrera === c.nombre && (
                            <div className="mt-4 space-y-4 animate-fade-in">
                              <h5 className="font-medium text-primary">Malla Curricular</h5>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {c.semestres.map((semestre) => (
                                  <div 
                                    key={semestre.nombre} 
                                    className="bg-card border border-border/50 rounded-lg p-4"
                                  >
                                    <h6 className="font-medium text-sm text-primary mb-3 pb-2 border-b border-border/50">
                                      {semestre.nombre}
                                    </h6>
                                    <ul className="space-y-2">
                                      {semestre.asignaturas.map((asignatura) => (
                                        <li 
                                          key={asignatura} 
                                          className="text-xs text-muted-foreground flex items-start gap-2"
                                        >
                                          <span className="w-1 h-1 rounded-full bg-primary/50 mt-1.5 flex-shrink-0" />
                                          {asignatura}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                              <p className="text-xs text-muted-foreground italic">
                                * Se muestran los primeros semestres. La malla completa está disponible al inscribirte.
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/inscripcion">
            <Button size="lg">
              Inscríbete en tu Carrera Favorita
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Carreras;
