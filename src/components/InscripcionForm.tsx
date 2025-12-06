import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, User, Mail, Phone, GraduationCap, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

const inscripcionSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(50, "Máximo 50 caracteres"),
  apellido: z.string().min(2, "El apellido debe tener al menos 2 caracteres").max(50, "Máximo 50 caracteres"),
  rut: z.string().min(8, "RUT inválido").max(12, "RUT inválido"),
  email: z.string().email("Email inválido"),
  telefono: z.string().min(9, "Teléfono inválido").max(12, "Teléfono inválido"),
  fechaNacimiento: z.string().min(1, "Selecciona tu fecha de nacimiento"),
  carrera: z.string().min(1, "Selecciona una carrera"),
  sede: z.string().min(1, "Selecciona una sede"),
  jornada: z.string().min(1, "Selecciona una jornada"),
});

type InscripcionData = z.infer<typeof inscripcionSchema>;

const carreras = [
  "Ingeniería en Informática",
  "Enfermería",
  "Kinesiología",
  "Ingeniería Comercial",
  "Derecho",
  "Diseño Gráfico",
  "Contador Auditor",
  "Técnico en Enfermería",
  "Construcción Civil",
  "Pedagogía en Educación Básica",
];

const sedes = [
  "Santiago Centro",
  "Providencia",
  "Viña del Mar",
  "Valparaíso",
  "Concepción",
  "Temuco",
  "Puerto Montt",
  "Antofagasta",
  "La Serena",
  "Talca",
];

const InscripcionForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<InscripcionData | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<InscripcionData>({
    resolver: zodResolver(inscripcionSchema),
  });

  const onSubmit = async (data: InscripcionData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Store in localStorage for now (will be replaced with database)
    const inscripciones = JSON.parse(localStorage.getItem("inscripciones") || "[]");
    const newInscripcion = {
      ...data,
      id: Date.now(),
      fechaInscripcion: new Date().toISOString(),
    };
    inscripciones.push(newInscripcion);
    localStorage.setItem("inscripciones", JSON.stringify(inscripciones));

    setSubmittedData(data);
    setIsSubmitted(true);
    
    toast({
      title: "¡Inscripción exitosa!",
      description: "Hemos recibido tu solicitud. Pronto nos contactaremos contigo.",
    });
  };

  const handleNewInscription = () => {
    setIsSubmitted(false);
    setSubmittedData(null);
    reset();
  };

  if (isSubmitted && submittedData) {
    return (
      <Card className="max-w-2xl mx-auto card-shadow animate-scale-in">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            ¡Inscripción Exitosa!
          </h2>
          <p className="text-muted-foreground mb-6">
            Gracias por inscribirte, {submittedData.nombre}. Pronto recibirás un correo de confirmación.
          </p>
          
          <div className="bg-secondary/50 rounded-xl p-6 text-left mb-6">
            <h3 className="font-semibold text-foreground mb-4">Resumen de tu inscripción:</h3>
            <div className="space-y-2 text-sm">
              <p><span className="text-muted-foreground">Nombre:</span> {submittedData.nombre} {submittedData.apellido}</p>
              <p><span className="text-muted-foreground">RUT:</span> {submittedData.rut}</p>
              <p><span className="text-muted-foreground">Carrera:</span> {submittedData.carrera}</p>
              <p><span className="text-muted-foreground">Sede:</span> {submittedData.sede}</p>
              <p><span className="text-muted-foreground">Jornada:</span> {submittedData.jornada}</p>
            </div>
          </div>

          <Button onClick={handleNewInscription} variant="outline">
            Realizar otra inscripción
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto card-shadow">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl">Formulario de Inscripción 2026</CardTitle>
        <CardDescription>
          Completa tus datos para iniciar tu proceso de admisión
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Información Personal
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre *</Label>
                <Input
                  id="nombre"
                  placeholder="Tu nombre"
                  {...register("nombre")}
                  className={errors.nombre ? "border-destructive" : ""}
                />
                {errors.nombre && (
                  <p className="text-sm text-destructive">{errors.nombre.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="apellido">Apellido *</Label>
                <Input
                  id="apellido"
                  placeholder="Tu apellido"
                  {...register("apellido")}
                  className={errors.apellido ? "border-destructive" : ""}
                />
                {errors.apellido && (
                  <p className="text-sm text-destructive">{errors.apellido.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rut">RUT *</Label>
                <Input
                  id="rut"
                  placeholder="12.345.678-9"
                  {...register("rut")}
                  className={errors.rut ? "border-destructive" : ""}
                />
                {errors.rut && (
                  <p className="text-sm text-destructive">{errors.rut.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="fechaNacimiento">Fecha de Nacimiento *</Label>
                <Input
                  id="fechaNacimiento"
                  type="date"
                  {...register("fechaNacimiento")}
                  className={errors.fechaNacimiento ? "border-destructive" : ""}
                />
                {errors.fechaNacimiento && (
                  <p className="text-sm text-destructive">{errors.fechaNacimiento.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Información de Contacto
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  {...register("email")}
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono *</Label>
                <Input
                  id="telefono"
                  type="tel"
                  placeholder="+56 9 1234 5678"
                  {...register("telefono")}
                  className={errors.telefono ? "border-destructive" : ""}
                />
                {errors.telefono && (
                  <p className="text-sm text-destructive">{errors.telefono.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Academic Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Información Académica
            </h3>
            
            <div className="space-y-2">
              <Label htmlFor="carrera">Carrera de Interés *</Label>
              <Select onValueChange={(value) => setValue("carrera", value)}>
                <SelectTrigger className={errors.carrera ? "border-destructive" : ""}>
                  <SelectValue placeholder="Selecciona una carrera" />
                </SelectTrigger>
                <SelectContent>
                  {carreras.map((carrera) => (
                    <SelectItem key={carrera} value={carrera}>
                      {carrera}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.carrera && (
                <p className="text-sm text-destructive">{errors.carrera.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sede">Sede *</Label>
                <Select onValueChange={(value) => setValue("sede", value)}>
                  <SelectTrigger className={errors.sede ? "border-destructive" : ""}>
                    <SelectValue placeholder="Selecciona una sede" />
                  </SelectTrigger>
                  <SelectContent>
                    {sedes.map((sede) => (
                      <SelectItem key={sede} value={sede}>
                        {sede}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.sede && (
                  <p className="text-sm text-destructive">{errors.sede.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="jornada">Jornada *</Label>
                <Select onValueChange={(value) => setValue("jornada", value)}>
                  <SelectTrigger className={errors.jornada ? "border-destructive" : ""}>
                    <SelectValue placeholder="Selecciona jornada" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="diurna">Diurna</SelectItem>
                    <SelectItem value="vespertina">Vespertina</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                  </SelectContent>
                </Select>
                {errors.jornada && (
                  <p className="text-sm text-destructive">{errors.jornada.message}</p>
                )}
              </div>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="animate-pulse">Enviando...</span>
              </>
            ) : (
              "Enviar Inscripción"
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Al enviar este formulario, aceptas nuestros términos y condiciones y política de privacidad.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default InscripcionForm;
