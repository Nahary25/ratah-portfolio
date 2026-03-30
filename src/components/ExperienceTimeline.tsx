import { motion } from "framer-motion";
import { Briefcase, Palette, Calendar, ExternalLink } from "lucide-react";
import { GridBackground, BrushStroke } from "./DesignElements";

const experiences = [
  {
    company: "C+ CONSULTING",
    role: "Webmaster / Intégrateur WordPress",
    type: "Freelance",
    period: "10/2025 – Présent",
    icon: Briefcase,
    gradient: "from-primary via-primary/80 to-accent",
    glowColor: "primary",
    missions: [
      "Création et gestion de sites web professionnels sous WordPress",
      "Intégration d'interfaces modernes, responsive et orientées UX",
      "Mise en ligne et gestion technique complète des sites",
      "Maintenance, optimisation des performances et amélioration continue",
      "Résolution de problèmes techniques et fiabilisation des plateformes",
    ],
    tags: ["WordPress", "PHP", "CSS", "UX", "Performance"],
  },
  {
    company: "C+ CONSULTING",
    role: "Designer Graphique",
    type: "Freelance",
    period: "10/2025 – Présent",
    icon: Palette,
    gradient: "from-orange via-orange/80 to-primary",
    glowColor: "orange",
    missions: [
      "Création de chartes graphiques (identité visuelle, couleurs, typographies)",
      "Conception de visuels et supports de communication",
      "Réalisation de maquettes UI adaptées aux besoins clients",
      "Design d'interfaces web modernes",
      "Veille créative et amélioration continue du design",
    ],
    tags: ["Figma", "UI/UX", "Branding", "Illustration", "Design System"],
  },
];

const ExperienceTimeline = () => (
  <section id="parcours" className="section-padding relative overflow-hidden">
    <GridBackground className="opacity-30" />

    <div className="container mx-auto relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge-outline mb-6 inline-block">// Parcours professionnel</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">
          Expériences Professionnelles
        </h2>
        <BrushStroke className="mx-auto mb-6" />
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
          Un parcours alliant expertise technique et créativité visuelle
        </p>
      </motion.div>

      {/* Cards grid */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            className="group relative"
          >
            {/* Outer glow on hover */}
            <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${exp.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-all duration-700`} />

            <div className="relative glass-strong rounded-3xl overflow-hidden h-full flex flex-col">
              {/* Top gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${exp.gradient}`} />

              {/* Header area */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <exp.icon className="text-primary-foreground" size={24} />
                    </motion.div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground tracking-tight">
                        {exp.company}
                      </h3>
                      <p className="text-sm text-orange font-medium">{exp.role}</p>
                    </div>
                  </div>
                </div>

                {/* Meta badges */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-orange/80 bg-orange/10 border border-orange/20 rounded-full px-3 py-1">
                    <Calendar size={11} />
                    {exp.period}
                  </div>
                  <span className="text-[10px] font-mono text-primary/60 bg-primary/5 border border-primary/15 rounded-full px-2.5 py-1">
                    {exp.type}
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-5" />
              </div>

              {/* Missions */}
              <div className="px-6 pb-4 flex-1">
                <ul className="space-y-2.5">
                  {exp.missions.map((mission, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + j * 0.06 }}
                      className="flex items-start gap-2.5 group/item"
                    >
                      <span className={`mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${exp.gradient} shrink-0 group-hover/item:scale-150 transition-transform duration-300`} />
                      <span className="text-muted-foreground text-sm leading-relaxed">{mission}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Tags footer */}
              <div className="px-6 pb-6 pt-2">
                <div className="h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent mb-4" />
                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.08, y: -1 }}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg border border-orange/20 text-orange/70 bg-orange/5 hover:bg-orange/10 hover:border-orange/40 cursor-default transition-colors duration-300"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceTimeline;
