import { motion } from "framer-motion";
import { CheckCircle, Lightbulb, PenTool, Code2, Rocket, HeartHandshake } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Consulta Inicial",
    description: "Nos reunimos contigo para entender tu visión, objetivos y necesidades específicas de tu proyecto.",
    features: ["Análisis de requerimientos", "Definición de alcance", "Propuesta personalizada"],
  },
  {
    icon: PenTool,
    step: "02",
    title: "Diseño y Planificación",
    description: "Creamos wireframes, mockups y definimos la arquitectura técnica de tu solución.",
    features: ["Diseño UI/UX", "Maquetas interactivas", "Plan de desarrollo"],
  },
  {
    icon: Code2,
    step: "03",
    title: "Desarrollo",
    description: "Nuestro equipo construye tu proyecto con las mejores tecnologías y prácticas del mercado.",
    features: ["Código limpio y escalable", "Pruebas continuas", "Reportes de avance"],
  },
  {
    icon: Rocket,
    step: "04",
    title: "Lanzamiento",
    description: "Desplegamos tu proyecto en producción con configuración óptima y capacitación incluida.",
    features: ["Deploy en la nube", "Configuración de dominio", "Capacitación de uso"],
  },
  {
    icon: HeartHandshake,
    step: "05",
    title: "Soporte Continuo",
    description: "Te acompañamos después del lanzamiento con mantenimiento y mejoras continuas.",
    features: ["Mantenimiento mensual", "Actualizaciones", "Soporte técnico"],
  },
];

const Temario = () => {
  return (
    <section id="temario" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="container relative z-10 px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Nuestro Proceso</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            ¿Cómo <span className="gradient-text">Trabajamos</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Un proceso transparente y eficiente para convertir tu idea en realidad
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-8 items-center ${
                  index % 2 === 0 ? "" : "lg:direction-rtl"
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:col-start-2 lg:pl-16"}`}>
                  <div className={`p-8 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-300 ${index % 2 === 0 ? "" : "lg:text-left"}`}>
                    <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? "lg:justify-end" : ""}`}>
                      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <span className="text-5xl font-bold text-primary/20">{step.step}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground mb-5">{step.description}</p>
                    <ul className={`space-y-2 ${index % 2 === 0 ? "lg:items-end" : ""}`}>
                      {step.features.map((feature, fIndex) => (
                        <li key={fIndex} className={`flex items-center gap-2 text-sm ${index % 2 === 0 ? "lg:justify-end" : ""}`}>
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Timeline Node (Desktop) */}
                <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/50" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Temario;
