import { motion } from "framer-motion";

const Footer = () => (
  <footer className="border-t border-border/50 py-8 px-4 relative">
    {/* Subtle grid */}
    <div className="absolute inset-0 opacity-[0.02]" style={{
      backgroundImage: `linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)`,
      backgroundSize: '40px 40px'
    }} />

    <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground relative z-10">
      <p className="font-mono text-xs">© {new Date().getFullYear()} Tahinjanahary Mahatradaibe</p>
      <motion.p
        className="font-display font-semibold italic text-orange"
        whileHover={{ scale: 1.05 }}
      >
        {"<Tahinjanahary />"}
      </motion.p>
    </div>
  </footer>
);

export default Footer;
