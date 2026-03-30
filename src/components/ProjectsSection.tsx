import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import project1 from "@/assets/projet1.png";
import project2 from "@/assets/projet2.png";
import project3 from "@/assets/projet3.png";
import { GridBackground, BrushStroke, CoordLabel } from "./DesignElements";

const projects = [
  { 
    title: "Plateforme E-commerce KMP DISTRUBITION", 
    desc: "Boutique en ligne moderne avec WooCommerce, paiement sécurisé et interface ultra-rapide", 
    image: project1, 
    category: "E-commerce", 
    techs: ["WordPress", "WooCommerce", "Elementor", "SEO"],
    link: "https://kmp-distri.com/"
  },
  { 
    title: "Application Web ENOI", 
    desc: "Dashboard analytique avec React, Node.js et visualisations de données en temps réel", 
    image: project2, 
    category: "Application Web", 
    techs: ["WordPress", "Elementor", "SEO"],
    link: "http://enoi.fr/"
  },
  { 
    title: "Site Vitrine pour la Partie SANTES-DEMAIN", 
    desc: "Site institutionnel élégant avec CMS WordPress, SEO optimisé et design responsive", 
    image: project3, 
    category: "Site Vitrine", 
    techs: ["WordPress", "Elementor", "SEO"],
    link: "https://santesdemain.fr/"
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding relative overflow-hidden">
    <GridBackground className="opacity-50" />

    <div className="container mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge-outline mb-6 inline-block">// Réalisations</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">
          Projets Réalisés
        </h2>
        <BrushStroke className="mx-auto mb-6" />
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
          Une sélection de projets qui illustrent mon expertise technique et ma créativité
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="group relative"
          >
            {/* Hover border */}
            <div className="absolute -inset-1 border border-dashed border-transparent group-hover:border-primary/20 rounded-xl transition-all duration-500 pointer-events-none">
              {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos, j) => (
                <div key={j} className={`absolute ${pos} w-2 h-2 border border-transparent group-hover:border-primary/40 bg-background rounded-[1px] transition-all duration-500`} />
              ))}
            </div>

            <div className="glass rounded-xl overflow-hidden hover:border-orange/30 hover:shadow-[0_0_30px_hsl(var(--orange)/0.08)] transition-all duration-300">
              
              {/* IMAGE */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category */}
                <span className="absolute top-3 right-3 font-mono text-[10px] bg-background/80 text-primary/70 px-2 py-0.5 rounded border border-primary/10">
                  {project.category}
                </span>

                {/* 🔥 Bouton cliquable seulement */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-orange flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
                  >
                    <ExternalLink className="text-primary-foreground" size={20} />
                  </a>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <CoordLabel x="0" y={`project.${i}`} className="mb-1" />
                <h3 className="font-display text-lg font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.techs.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded border border-primary/20 text-primary/70"
                    >
                      {tech}
                    </span>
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

export default ProjectsSection;