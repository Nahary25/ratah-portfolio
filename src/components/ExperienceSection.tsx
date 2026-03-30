import { motion } from "framer-motion";
import { Monitor, Pen, Settings, Search, ShoppingCart, Shield, Zap, Wrench } from "lucide-react";
import { GridBackground, BrushStroke } from "./DesignElements";

const services = [
  { icon: Monitor, title: "Intégration WordPress", desc: "Transformation de maquettes en sites WordPress sur-mesure, développement de thèmes personnalisés", tags: ["Thèmes custom", "Page builders", "Gutenberg"] },
  { icon: Pen, title: "UI/UX Design", desc: "Conception d'interfaces modernes et intuitives avec Figma, prototypage interactif", tags: ["Design systems", "Wireframing", "Prototyping"] },
  { icon: Settings, title: "Webmastering", desc: "Gestion technique complète de vos sites web, surveillance de la performance", tags: ["Monitoring", "Administration", "Support"] },
  { icon: Search, title: "Optimisation SEO", desc: "Amélioration du référencement naturel et optimisation de la vitesse", tags: ["SEO on-page", "Performance", "Core Web Vitals"] },
  { icon: ShoppingCart, title: "E-commerce", desc: "Création de boutiques en ligne performantes avec WooCommerce", tags: ["WooCommerce", "Paiements", "Analytics"] },
  { icon: Shield, title: "Maintenance & Sécurité", desc: "Mises à jour, sauvegardes automatiques et protection des sites", tags: ["Sécurisation", "Backups", "Mises à jour"] },
  { icon: Zap, title: "Optimisation de Sites", desc: "Amélioration des performances, compression et mise en cache", tags: ["Speed", "Caching", "CDN"] },
  { icon: Wrench, title: "Développement Custom", desc: "Création de plugins WordPress, fonctionnalités spécifiques et API", tags: ["Plugins", "API REST", "Custom"] },
];

const ExperienceSection = () => (
  <section id="expertise" className="section-padding relative overflow-hidden">
    <GridBackground className="opacity-50" />

    {/* Decorative SVG lines */}
    <svg className="absolute top-0 right-0 w-96 h-96 pointer-events-none opacity-10" viewBox="0 0 400 400" fill="none">
      <motion.rect x="50" y="50" width="300" height="300" rx="8" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="8 4" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} />
      <motion.line x1="50" y1="200" x2="350" y2="200" stroke="hsl(var(--primary))" strokeWidth="0.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.5 }} />
      <motion.line x1="200" y1="50" x2="200" y2="350" stroke="hsl(var(--primary))" strokeWidth="0.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.7 }} />
    </svg>

    <div className="container mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge-outline mb-6 inline-block">// Domaines d'expertise</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">
          Services Professionnels
        </h2>
        <BrushStroke className="mx-auto mb-6" />
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
          Une expertise complète pour accompagner tous vos projets web, du concept à la mise en ligne
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative"
          >
            {/* Hover bounding box */}
            <div className="absolute -inset-0.5 border border-dashed border-transparent group-hover:border-primary/20 rounded-xl transition-all duration-500 pointer-events-none" />

            <div className="glass rounded-xl p-5 hover:border-orange/30 hover:shadow-[0_0_30px_hsl(var(--orange)/0.08)] transition-all duration-300 h-full flex flex-col">
              <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-primary/20 to-orange/10 border border-orange/10 flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_hsl(var(--orange)/0.2)] transition-all duration-300">
                <service.icon className="text-orange" size={20} />
              </div>
              <h3 className="font-display font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{service.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded border border-orange/20 text-orange/70">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Banner - Premium split design */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl overflow-hidden"
      >
        {/* Gradient border */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-orange to-accent rounded-2xl" />
        
        <div className="relative m-[1px] bg-background rounded-2xl overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
            {/* Left: animated icon cluster */}
            <div className="relative w-32 h-32 shrink-0">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-primary/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-3 rounded-full border border-dashed border-orange/20"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-orange flex items-center justify-center shadow-[0_0_40px_hsl(var(--orange)/0.3)]">
                  <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-primary-foreground" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              {/* Floating dots */}
              <motion.div animate={{ y: [-3, 3, -3] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-2 right-2 w-2 h-2 rounded-full bg-orange/60" />
              <motion.div animate={{ y: [3, -3, 3] }} transition={{ duration: 2.5, repeat: Infinity }} className="absolute bottom-4 left-1 w-1.5 h-1.5 rounded-full bg-primary/60" />
            </div>

            {/* Right: content */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
                <span className="text-gradient">Un projet en tête</span>
                <span className="text-orange"> ?</span>
              </h3>
              <p className="text-muted-foreground max-w-lg mb-6">
                Discutons de votre vision et transformons-la en réalité digitale. Je suis disponible pour collaborer sur vos projets ambitieux.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 md:justify-start justify-center">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-orange text-primary-foreground font-display font-semibold px-8 py-3.5 rounded-xl hover:shadow-[0_0_40px_hsl(var(--orange)/0.3)] transition-all duration-300"
                >
                  Démarrer un projet
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2"><path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </motion.button>
                <span className="text-xs font-mono text-muted-foreground">Réponse sous 24h</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ExperienceSection;
