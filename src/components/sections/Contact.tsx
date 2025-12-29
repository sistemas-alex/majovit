import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "573105247136";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const Contact = () => {
  const contactInfo = [
    { icon: Mail, label: "Email", value: "alexanderolmedo100@gmail.com" },
    { icon: Phone, label: "Teléfono", value: "+57 310 524 7136" },
    { icon: MapPin, label: "Ubicación", value: "Colombia" },
    { icon: MessageCircle, label: "WhatsApp", value: "+57 310 524 7136" },
  ];

  return (
    <section id="contacto" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 via-background to-background" />

      <div className="container relative z-10 px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contáctanos</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            ¿Listo para <span className="gradient-text">Empezar</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Cuéntanos sobre tu proyecto y recibe una cotización personalizada sin compromiso
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl bg-card border border-border"
            >
              <h3 className="text-2xl font-bold mb-6">Información de Contacto</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-semibold text-foreground">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* WhatsApp CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center"
            >
              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">¿Tienes un proyecto en mente?</h3>
                <p className="text-muted-foreground mb-6">
                  Escríbenos directamente por WhatsApp y te responderemos en menos de 24 horas
                </p>
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="w-full"
                  onClick={() => window.open(WHATSAPP_URL, '_blank')}
                >
                  <MessageCircle className="w-5 h-5" />
                  Escríbenos por WhatsApp
                </Button>
              </div>

              {/* Quote Box */}
              <div className="p-6 rounded-2xl bg-card border border-border mt-6">
                <blockquote className="text-lg italic text-muted-foreground mb-4">
                  "Atrévete a pensar diferente y crea tu propia revolución en línea."
                </blockquote>
                <p className="text-primary font-semibold">— Steve Jobs</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
