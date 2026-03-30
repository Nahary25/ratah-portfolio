import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Facebook } from "lucide-react";
import { useState } from "react";
import { GridBackground, BrushStroke, BoundingBox } from "./DesignElements";

const contactInfo = [
  { icon: Mail, label: "Email", value: "contact@zafiniaina.dev", href: "mailto:contact@zafiniaina.dev" },
  { icon: Phone, label: "Téléphone", value: "+261 34 65 182 56", href: "tel:+261346518256" },
  { icon: MapPin, label: "Localisation", value: "Fianarantsoa 301 – Madagascar", href: undefined },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message envoyé ! (fonctionnalité à connecter)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <GridBackground className="opacity-50" />

      {/* Decorative vector */}
      <svg className="absolute bottom-0 left-0 w-80 h-80 pointer-events-none opacity-10" viewBox="0 0 300 300" fill="none">
        <motion.circle cx="150" cy="150" r="120" stroke="hsl(var(--primary))" strokeWidth="0.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} />
        <motion.circle cx="150" cy="150" r="80" stroke="hsl(var(--accent))" strokeWidth="0.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.5 }} />
      </svg>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge-outline mb-6 inline-block">// Restons en contact</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">
            Démarrons votre projet
          </h2>
          <BrushStroke className="mx-auto mb-6" />
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Une idée de projet ? N'hésitez pas à me contacter pour donner vie à vos ambitions digitales.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass-strong rounded-xl p-6 md:p-8 space-y-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-primary/40">{"<form>"}</span>
              <h3 className="font-display text-xl font-semibold">Envoyez-moi un message</h3>
            </div>
            <div>
              <label htmlFor="name" className="block text-sm text-muted-foreground mb-1.5 font-mono text-xs">// Votre nom</label>
              <input
                id="name" type="text" required maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg bg-secondary/50 border border-border px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/30 transition"
                placeholder="Ratah Nahary"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-muted-foreground mb-1.5 font-mono text-xs">// Votre email</label>
              <input
                id="email" type="email" required maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg bg-secondary/50 border border-border px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/30 transition"
                placeholder="ratah.nahary@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-muted-foreground mb-1.5 font-mono text-xs">// Votre message</label>
              <textarea
                id="message" required maxLength={1000} rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-lg bg-secondary/50 border border-border px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/30 transition resize-none"
                placeholder="Décrivez votre projet ou posez-moi vos questions..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-orange text-primary-foreground font-display font-semibold px-8 py-3 rounded-lg hover:shadow-[0_0_30px_hsl(var(--orange)/0.3)] transition-all duration-300"
            >
              Envoyer le message <Send size={16} />
            </motion.button>
          </motion.form>

          {/* Right info cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info) => {
              const Wrapper = info.href ? 'a' : 'div';
              return (
                <Wrapper
                  key={info.label}
                  {...(info.href ? { href: info.href } : {})}
                  className="glass rounded-xl p-5 flex items-center gap-4 hover:border-orange/30 transition-all duration-300 group cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-primary/20 to-orange/10 border border-orange/10 flex items-center justify-center shrink-0 group-hover:shadow-[0_0_15px_hsl(var(--orange)/0.2)] transition-all duration-300">
                    <info.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-primary/40">{`{${info.label}}`}</p>
                    <p className="font-display font-semibold text-sm group-hover:text-orange transition-colors duration-300">{info.value}</p>
                  </div>
                </Wrapper>
              );
            })}

            {/* Social links */}
            <div className="glass rounded-xl p-5 hover:border-primary/20 transition-all duration-300">
              <h4 className="font-display font-semibold mb-3 text-sm">Suivez-moi sur les réseaux</h4>
              <div className="flex gap-3">
                {[
                  { Icon: Linkedin, href: "#" },
                  { Icon: Github, href: "#" },
                  { Icon: Facebook, href: "#" },
                ].map(({ Icon, href }, i) => (
                  <motion.a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-11 h-11 rounded-lg bg-gradient-to-br from-primary/20 to-orange/10 border border-orange/10 flex items-center justify-center hover:shadow-[0_0_20px_hsl(var(--orange)/0.2)] transition-all duration-300"
                  >
                    <Icon className="text-primary" size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <BoundingBox>
              <div className="glass rounded-xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange animate-pulse" />
                  <h4 className="font-display font-semibold text-sm">Disponible</h4>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Actuellement disponible pour des missions freelance. Temps de réponse moyen : 24h.
                </p>
              </div>
            </BoundingBox>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
