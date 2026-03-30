import { motion } from "framer-motion";
import { Code, Palette, Monitor, Globe } from "lucide-react";
import { GridBackground, BoundingBox, BrushStroke, CoordLabel } from "./DesignElements";

const services = [
  { icon: Code, title: "Développement Web", desc: "Création d'applications web modernes avec les dernières technologies : React, Vue.js, Node.js", color: "from-primary/20 to-accent/10" },
  { icon: Palette, title: "UI/UX Design", desc: "Conception d'interfaces élégantes et intuitives avec Figma, centrées sur l'expérience utilisateur", color: "from-orange/20 to-primary/10" },
  { icon: Monitor, title: "WordPress Expert", desc: "Intégration, personnalisation et optimisation de sites WordPress professionnels et e-commerce", color: "from-accent/15 to-orange/15" },
  { icon: Globe, title: "Webmastering", desc: "Gestion technique complète, optimisation SEO, maintenance et performance de vos sites web", color: "from-orange/15 to-accent/15" },
];

const values = [
  { title: "Qualité & Excellence", desc: "Code propre, design soigné, performance optimale" },
  { title: "Autonomie & Réactivité", desc: "Gestion de projet efficace, respect des délais" },
  { title: "Créativité & Innovation", desc: "Solutions modernes adaptées à vos besoins" },
  { title: "Communication & Fiabilité", desc: "Transparence totale et engagement professionnel" },
];

const infoCards = [
  { label: "Spécialisation", value: "Sites vitrines • E-commerce • Applications web • SaaS" },
  { label: "Compétences clés", value: "Full-stack Development • UI/UX Design • WordPress • SEO" },
  { label: "Approche", value: "Agile • Responsive Design • Performance First • User-Centric" },
];

const AboutSection = () => (
  <section id="about" className="section-padding relative overflow-hidden">
    <GridBackground className="opacity-50" />

    <div className="container mx-auto relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge-outline mb-6 inline-block">// À propos de moi</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">
          Polyvalence &amp; Excellence
        </h2>
        <BrushStroke className="mx-auto mb-6" />
        <p className="max-w-3xl mx-auto text-muted-foreground text-lg leading-relaxed">
          Développeur full-stack passionné, je combine expertise technique et sensibilité créative pour donner vie à des projets web d'exception.
        </p>
      </motion.div>

      {/* 4 Service cards with bounding box hover */}
      <div className="grid md:grid-cols-2 gap-6 mb-16">
        {services.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative"
          >
            {/* Bounding box visible on hover */}
            <div className="absolute -inset-1 border border-dashed border-transparent group-hover:border-primary/20 rounded-lg transition-all duration-500 pointer-events-none">
              <div className="absolute -top-1 -left-1 w-2 h-2 border border-primary/0 group-hover:border-primary/40 bg-background rounded-[1px] transition-all duration-500" />
              <div className="absolute -top-1 -right-1 w-2 h-2 border border-primary/0 group-hover:border-primary/40 bg-background rounded-[1px] transition-all duration-500" />
              <div className="absolute -bottom-1 -left-1 w-2 h-2 border border-primary/0 group-hover:border-primary/40 bg-background rounded-[1px] transition-all duration-500" />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 border border-primary/0 group-hover:border-primary/40 bg-background rounded-[1px] transition-all duration-500" />
            </div>

            <div className="glass rounded-xl p-6 flex items-start gap-5 hover:border-primary/30 transition-all duration-300 h-full">
              <div className={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center border border-primary/10`}>
                <item.icon className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Values + Info cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <BoundingBox className="p-0.5">
          <div className="glass-strong rounded-xl p-8 md:p-10">
            <div className="grid lg:grid-cols-2 gap-10">
              <div>
                <CoordLabel x="0" y="section.values" className="mb-2" />
                <h3 className="font-display text-2xl md:text-3xl font-bold text-gradient mb-8">
                  Mes valeurs professionnelles
                </h3>
                <div className="space-y-5">
                  {values.map((v, i) => (
                    <motion.div
                      key={v.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <span className="w-2 h-2 rounded-full bg-orange mt-2 shrink-0" />
                      <div>
                        <h4 className="font-display font-semibold mb-0.5">{v.title}</h4>
                        <p className="text-muted-foreground text-sm">{v.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {infoCards.map((card, i) => (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-xl p-5 hover:border-primary/20 transition-all duration-300"
                  >
                    <p className="font-mono text-xs text-primary/50 mb-1">{`{${card.label}}`}</p>
                    <p className="font-display font-semibold text-sm">{card.value}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </BoundingBox>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
