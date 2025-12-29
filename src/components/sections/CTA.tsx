import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Rocket } from "lucide-react";

const WHATSAPP_NUMBER = "573105247136";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary animate-gradient" style={{ backgroundSize: '200% 200%' }} />
      <div className="absolute inset-0 bg-background/90" />

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '-2s' }} />

      <div className="container relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/40 mb-8">
            <Rocket className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">¡Oferta Especial!</span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
            Transforma tu Negocio{" "}
            <span className="gradient-text">Hoy Mismo</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Obtén un 20% de descuento en tu primer proyecto. Consulta gratis sin compromiso 
            y descubre cómo podemos ayudarte a crecer.
          </p>

          <div className="flex justify-center">
            <Button 
              variant="hero" 
              size="xl" 
              className="group"
              onClick={() => window.open(WHATSAPP_URL, '_blank')}
            >
              <MessageCircle className="w-5 h-5" />
              Escríbenos por WhatsApp
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-8">
            ✓ Sin compromiso &nbsp;&nbsp; ✓ Respuesta en 24 hrs &nbsp;&nbsp; ✓ Cotización gratuita
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
