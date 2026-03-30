import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import profileVideo from "@/assets/mon-profile-video.mp4";
import { GridBackground, GuideLines, CoordLabel, VectorDecor, RulerEdge } from "./DesignElements";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleVideoSpeed = (video: HTMLVideoElement) => {
    video.playbackRate = 5;

    setTimeout(() => {
      video.playbackRate = 1.5;
    }, 200);
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-start lg:items-center relative overflow-hidden pt-28 sm:pt-32 lg:pt-24"
    >
      <GridBackground />
      <GuideLines />

      <VectorDecor className="top-20 right-10 w-[300px] h-[300px] opacity-40" />
      <VectorDecor className="bottom-20 left-10 w-[200px] h-[200px] opacity-30 rotate-180" />

      <div className="absolute top-0 left-8 right-8 z-10">
        <RulerEdge direction="horizontal" />
      </div>
      <div className="absolute top-8 left-0 bottom-8 z-10">
        <RulerEdge direction="vertical" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Coord label seulement desktop */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="hidden lg:block"
            >
              <CoordLabel x="0" y="0" className="mb-3" />
              <span className="badge-outline mb-8 inline-block">
                // Disponible pour de nouveaux projets
              </span>
            </motion.div>

            {/* Mobile profile video */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="lg:hidden flex flex-col items-center mb-8"
            >
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 group">
                {/* Glow */}
                <div
                  className="absolute -inset-3 rounded-full opacity-70 blur-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--orange)), hsl(var(--accent)))",
                  }}
                />

                {/* Border */}
                <motion.div
                  className="absolute -inset-[2px] rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 0deg, hsl(var(--primary)), hsl(var(--orange)), hsl(var(--accent)), hsl(var(--primary)))",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />

                {/* Video */}
                <div className="relative w-full h-full rounded-full p-2 bg-background">
                  <div className="relative w-full h-full rounded-full overflow-hidden border border-white/10">
                    <video
                      src={profileVideo}
                      autoPlay
                      muted
                      playsInline
                      onLoadedData={(e) => handleVideoSpeed(e.currentTarget)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>

                {/* Badge disponible mobile */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-strong rounded-full px-4 py-2 flex items-center gap-2 border border-orange/30 shadow-[0_0_20px_hsl(var(--orange)/0.15)]"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-orange animate-pulse" />
                  <span className="text-sm font-semibold text-foreground whitespace-nowrap">
                    Disponible
                  </span>
                </motion.div>
              </div>
            </motion.div>

            <h1 className="font-display font-bold leading-[1.05] mb-6">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-foreground text-4xl md:text-5xl lg:text-6xl block"
              >
                ZAFINIAINA
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="text-gradient text-4xl md:text-5xl lg:text-6xl block italic"
              >
                Tahinjanahary
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-foreground text-4xl md:text-5xl lg:text-6xl block"
              >
                Mahatradaibe
              </motion.span>
            </h1>

            {/* Brush stroke underline */}
            <motion.svg
              width="280"
              height="12"
              viewBox="0 0 280 12"
              fill="none"
              className="mb-6 -mt-2 mx-auto lg:mx-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.path
                d="M0 6 C40 2, 80 10, 140 6 C200 2, 240 10, 280 6"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeOpacity="0.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1, ease: "easeOut" }}
              />
            </motion.svg>

            <h2 className="font-display text-xl md:text-2xl text-muted-foreground font-medium mb-6">
              <span className="font-mono text-primary/60 text-sm mr-2">&lt;</span>
              Développeur Web, UI Designer
              <br />
              <span className="text-primary">&amp; Intégrateur WordPress</span>
              <span className="font-mono text-primary/60 text-sm ml-2">/&gt;</span>
            </h2>

            <p className="text-muted-foreground max-w-lg mb-10 leading-relaxed mx-auto lg:mx-0">
              Créateur d'expériences web modernes et performantes. Je transforme vos idées en solutions digitales élégantes, alliant design créatif et développement technique de pointe.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("#projects")}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-display font-semibold px-8 py-3.5 rounded-lg hover:shadow-[0_0_30px_hsl(210_100%_60%/0.3)] transition-all duration-300"
              >
                Voir mes projets
                <ArrowRight size={18} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("#contact")}
                className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-display font-semibold px-8 py-3.5 rounded-lg hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300"
              >
                <Mail size={18} />
                Me contacter
              </motion.button>
            </div>
          </motion.div>

          {/* Desktop video only */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:flex justify-center"
          >
            <div className="relative max-w-md w-full group">
              <motion.div
                className="absolute -inset-3 rounded-2xl opacity-60 blur-xl"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--orange)), hsl(var(--accent)))",
                }}
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="absolute -inset-[2px] rounded-2xl"
                style={{
                  background:
                    "conic-gradient(from 0deg, hsl(var(--primary)), hsl(var(--orange)), hsl(var(--accent)), hsl(var(--primary)))",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative bg-background rounded-2xl p-2">
                <div className="overflow-hidden rounded-xl relative">
                  <video
                    src={profileVideo}
                    autoPlay
                    muted
                    playsInline
                    onLoadedData={(e) => handleVideoSpeed(e.currentTarget)}
                    className="w-full h-auto object-cover aspect-[3/4] group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-orange rounded-tl-lg" />
              <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-primary rounded-tr-lg" />
              <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-accent rounded-bl-lg" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-orange rounded-br-lg" />

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0 }}
                className="absolute -bottom-5 -right-5 glass-strong rounded-xl px-4 py-2.5 flex items-center gap-2.5 border border-orange/30 shadow-[0_0_20px_hsl(var(--orange)/0.15)]"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-orange animate-pulse" />
                <div>
                  <span className="text-xs font-mono text-muted-foreground block">Status</span>
                  <span className="text-sm font-semibold text-foreground">Disponible</span>
                </div>
              </motion.div>

              <CoordLabel x="420" y="80" className="absolute -top-7 left-0" />
              <CoordLabel x="820" y="560" className="absolute -bottom-7 right-12" />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        {/* Desktop mouse */}
        <div className="hidden sm:flex flex-col items-center gap-2">
          <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-1">
            <motion.div
              className="w-1.5 h-1.5 bg-primary rounded-full"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>

          <span className="text-xs text-muted-foreground tracking-wider">
            Défiler
          </span>
        </div>
</motion.div>

    </section>
  );
};

export default HeroSection;