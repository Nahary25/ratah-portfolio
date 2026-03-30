import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import { GridBackground, BrushStroke } from "./DesignElements";

const faqs = [
  {
    question: "Quels types de sites web pouvez-vous créer ?",
    answer: "Je réalise des sites vitrines, e-commerce (WooCommerce), portfolios, blogs et applications web sur-mesure. Chaque projet est conçu pour être responsive, performant et optimisé SEO.",
  },
  {
    question: "Travaillez-vous uniquement avec WordPress ?",
    answer: "WordPress est ma spécialité principale, mais je maîtrise également React, HTML/CSS/JS et d'autres technologies modernes. Je choisis l'outil le plus adapté à chaque projet.",
  },
  {
    question: "Comment se déroule un projet avec vous ?",
    answer: "Le processus suit 4 étapes : briefing & analyse des besoins, maquettage UI/UX sur Figma, développement & intégration, puis mise en ligne avec formation à l'utilisation du site.",
  },
  {
    question: "Proposez-vous la maintenance après la livraison ?",
    answer: "Oui, je propose des forfaits de maintenance incluant les mises à jour, sauvegardes automatiques, surveillance de sécurité et optimisation des performances de manière continue.",
  },
  {
    question: "Quels sont vos tarifs et délais ?",
    answer: "Les tarifs varient selon la complexité du projet. Un site vitrine se réalise en 1 à 3 semaines, un e-commerce en 3 à 6 semaines. Je fournis un devis détaillé et gratuit après le premier échange.",
  },
  {
    question: "Pouvez-vous aussi créer mon identité visuelle ?",
    answer: "Absolument ! Je conçois des chartes graphiques complètes : logo, palette de couleurs, typographies, supports print et digitaux. Le design est au cœur de mon approche.",
  },
];

const FAQItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 rounded-2xl glass hover:border-orange/30 transition-all duration-300 text-left"
      >
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-orange/50 shrink-0">0{index + 1}</span>
          <span className="font-display font-semibold text-foreground text-sm md:text-base">{faq.question}</span>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
            open ? "bg-gradient-to-br from-primary to-orange text-primary-foreground" : "bg-primary/10 text-primary"
          }`}
        >
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="text-muted-foreground text-sm leading-relaxed px-5 pb-5 pt-2 ml-10">
          {faq.answer}
        </p>
      </motion.div>
    </motion.div>
  );
};

const FAQSection = () => (
  <section id="faq" className="section-padding relative overflow-hidden">
    <GridBackground className="opacity-30" />

    <div className="container mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge-outline mb-6 inline-block">// Questions fréquentes</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">
          F.A.Q
        </h2>
        <BrushStroke className="mx-auto mb-6" />
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
          Les réponses aux questions les plus courantes sur mes services
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, i) => (
          <FAQItem key={i} faq={faq} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
