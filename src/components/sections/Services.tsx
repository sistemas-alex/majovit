import { motion } from "framer-motion";
import { Globe, Code, Smartphone, Database, ShoppingCart, Palette, Headphones, Zap } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Páginas Web Profesionales",
    description: "Diseño y desarrollo de sitios web modernos, responsivos y optimizados para SEO que capturan la esencia de tu marca.",
  },
  {
    icon: ShoppingCart,
    title: "Tiendas en Línea",
    description: "E-commerce completo con carrito de compras, pasarelas de pago y gestión de inventario para vender 24/7.",
  },
  {
    icon: Code,
    title: "Sistemas a Medida",
    description: "Software personalizado que automatiza tus procesos y mejora la productividad de tu empresa.",
  },
  {
    icon: Smartphone,
    title: "Apps Web Progresivas",
    description: "Aplicaciones que funcionan en cualquier dispositivo con experiencia nativa y sin necesidad de instalación.",
  },
  {
    icon: Database,
    title: "Hosting y Dominios",
    description: "Alojamiento web seguro, rápido y confiable con soporte técnico incluido y certificados SSL.",
  },
  {
    icon: Palette,
    title: "Diseño UI/UX",
    description: "Interfaces intuitivas y atractivas que mejoran la experiencia de tus usuarios y aumentan conversiones.",
  },
  {
    icon: Headphones,
    title: "Soporte Técnico",
    description: "Mantenimiento continuo, actualizaciones y soporte técnico para mantener tu sitio siempre funcionando.",
  },
  {
    icon: Zap,
    title: "Optimización Web",
    description: "Mejoramos el rendimiento, velocidad y posicionamiento SEO de tu sitio web existente.",
  },
];

const Services = () => {
  return (
    <section id="servicios" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container relative z-10 px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Nuestros Servicios</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Todo lo que Necesitas para{" "}
            <span className="gradient-text">Triunfar en Digital</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ofrecemos soluciones completas para llevar tu negocio al siguiente nivel tecnológico
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
