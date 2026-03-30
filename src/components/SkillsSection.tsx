import { motion } from "framer-motion";
import { GridBackground, BrushStroke } from "./DesignElements";

const row1 = [
  { name: "Vue.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
  { name: "Node.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "PHP", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "Python", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "WordPress", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
  { name: "Figma", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Git", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
];

const row2 = [
  { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TypeScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "HTML5", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "PostgreSQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Tailwind", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
];

const TechCard = ({ tech }: { tech: { name: string; url: string } }) => (
  <div className="group relative shrink-0 mx-3">
    {/* Bounding box on hover */}
    <div className="absolute -inset-1 border border-dashed border-transparent group-hover:border-primary/30 rounded-lg transition-all duration-300 pointer-events-none">
      <div className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 border border-transparent group-hover:border-primary/50 bg-background transition-all duration-300" />
      <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 border border-transparent group-hover:border-primary/50 bg-background transition-all duration-300" />
      <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 border border-transparent group-hover:border-primary/50 bg-background transition-all duration-300" />
      <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 border border-transparent group-hover:border-primary/50 bg-background transition-all duration-300" />
    </div>

    <div className="glass rounded-xl w-24 h-24 md:w-28 md:h-28 flex flex-col items-center justify-center gap-2 group-hover:border-orange/30 group-hover:shadow-[0_0_25px_hsl(var(--orange)/0.15)] transition-all duration-300">
      <img
        src={tech.url}
        alt={tech.name}
        className="w-10 h-10 md:w-11 md:h-11 group-hover:scale-110 transition-transform duration-300"
        loading="lazy"
      />
      <span className="text-[10px] font-mono text-muted-foreground group-hover:text-orange/80 transition-colors">{tech.name}</span>
    </div>
  </div>
);

const SkillsSection = () => (
  <section id="skills" className="section-padding relative overflow-hidden">
    <GridBackground className="opacity-50" />

    <div className="container mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="badge-outline mb-6 inline-block">// Technologies &amp; Outils</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">
          Stack Technique
        </h2>
        <BrushStroke className="mx-auto mb-6" />
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
          Une maîtrise complète des technologies modernes pour créer des solutions web performantes
        </p>
      </motion.div>

      {/* Marquee row 1: left to right */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative mb-6"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div className="flex animate-marquee-left hover:[animation-play-state:paused]">
            {[...row1, ...row1, ...row1].map((tech, i) => (
              <TechCard key={`r1-${i}`} tech={tech} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Marquee row 2: right to left */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div className="flex animate-marquee-right hover:[animation-play-state:paused]">
            {[...row2, ...row2, ...row2].map((tech, i) => (
              <TechCard key={`r2-${i}`} tech={tech} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default SkillsSection;
