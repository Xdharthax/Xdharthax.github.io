import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InscripcionForm from "@/components/InscripcionForm";
import { ArrowLeft, Clock, FileCheck, Bell } from "lucide-react";
import { Link } from "react-router-dom";

const pasos = [
  {
    icon: FileCheck,
    title: "Completa el formulario",
    description: "Ingresa tus datos personales y académicos",
  },
  {
    icon: Bell,
    title: "Recibe confirmación",
    description: "Te enviaremos un correo con los siguientes pasos",
  },
  {
    icon: Clock,
    title: "Agenda tu entrevista",
    description: "Un asesor te contactará para agendar",
  },
];

const Inscripcion = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          {/* Back link */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>

          {/* Page header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Inscripción Admisión 2026
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comienza tu camino hacia el éxito profesional. Completa el formulario y un asesor te contactará.
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
            {pasos.map((paso, index) => (
              <div 
                key={paso.title}
                className="flex flex-col items-center text-center p-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 relative">
                  <paso.icon className="h-6 w-6 text-primary" />
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">{paso.title}</h3>
                <p className="text-sm text-muted-foreground">{paso.description}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <InscripcionForm />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Inscripcion;
