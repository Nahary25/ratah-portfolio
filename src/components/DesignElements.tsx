import { motion } from "framer-motion";

/** Animated grid background with construction lines */
export const GridBackground = ({ className = "" }: { className?: string }) => (
  <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
    {/* Main grid */}
    <div className="absolute inset-0 opacity-[0.04]" style={{
      backgroundImage: `
        linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
        linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)
      `,
      backgroundSize: '60px 60px'
    }} />
    {/* Sub-grid */}
    <div className="absolute inset-0 opacity-[0.02]" style={{
      backgroundImage: `
        linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
        linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)
      `,
      backgroundSize: '20px 20px'
    }} />
  </div>
);

/** Animated guide lines that draw in */
export const GuideLines = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Horizontal guide */}
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
      className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent origin-left"
    />
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut", delay: 0.8 }}
      className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent origin-right"
    />
    {/* Vertical guide */}
    <motion.div
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut", delay: 0.6 }}
      className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/15 to-transparent origin-top"
    />
    <motion.div
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut", delay: 1 }}
      className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent origin-bottom"
    />
  </div>
);

/** Bounding box with transform handles */
export const BoundingBox = ({ className = "", children }: { className?: string; children?: React.ReactNode }) => (
  <div className={`relative ${className}`}>
    {/* Dashed border */}
    <div className="absolute inset-0 border border-dashed border-primary/25 rounded-sm pointer-events-none" />
    {/* Corner handles */}
    {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos, i) => (
      <div key={i} className={`absolute ${pos} w-2.5 h-2.5 border-2 border-primary/50 bg-background rounded-[2px] pointer-events-none`} />
    ))}
    {/* Side handles */}
    {["top-1/2 -left-1 -translate-y-1/2", "top-1/2 -right-1 -translate-y-1/2", "-top-1 left-1/2 -translate-x-1/2", "-bottom-1 left-1/2 -translate-x-1/2"].map((pos, i) => (
      <div key={i + 4} className={`absolute ${pos} w-2 h-2 border-2 border-primary/40 bg-background rounded-[1px] pointer-events-none`} />
    ))}
    {children}
  </div>
);

/** Coordinate label like in design tools */
export const CoordLabel = ({ x, y, className = "" }: { x: string; y: string; className?: string }) => (
  <div className={`font-mono text-[10px] text-primary/40 ${className}`}>
    x: {x} y: {y}
  </div>
);

/** SVG decorative vector paths that animate stroke */
export const VectorDecor = ({ className = "" }: { className?: string }) => (
  <svg className={`absolute pointer-events-none ${className}`} width="200" height="200" viewBox="0 0 200 200" fill="none">
    <motion.path
      d="M 10 100 Q 50 10, 100 80 T 190 100"
      stroke="hsl(var(--primary))"
      strokeWidth="1"
      strokeOpacity="0.15"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
    <motion.circle
      cx="100" cy="80" r="30"
      stroke="hsl(var(--primary))"
      strokeWidth="0.5"
      strokeOpacity="0.1"
      fill="none"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
    />
  </svg>
);

/** Ruler marks along edges */
export const RulerEdge = ({ direction = "horizontal", className = "" }: { direction?: "horizontal" | "vertical"; className?: string }) => {
  const marks = Array.from({ length: 20 }, (_, i) => i);
  if (direction === "horizontal") {
    return (
      <div className={`flex items-end h-3 opacity-20 ${className}`}>
        {marks.map(i => (
          <div key={i} className="flex-1 flex flex-col items-start">
            <div className={`w-px ${i % 5 === 0 ? 'h-3' : 'h-1.5'} bg-primary/40`} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={`flex flex-col items-end w-3 opacity-20 ${className}`}>
      {marks.map(i => (
        <div key={i} className="flex-1 flex items-start">
          <div className={`h-px ${i % 5 === 0 ? 'w-3' : 'w-1.5'} bg-primary/40`} />
        </div>
      ))}
    </div>
  );
};

/** Brush stroke decorative element */
export const BrushStroke = ({ className = "" }: { className?: string }) => (
  <svg className={`pointer-events-none ${className}`} width="300" height="20" viewBox="0 0 300 20" fill="none">
    <motion.path
      d="M0 10 C30 2, 60 18, 100 8 C140 -2, 180 20, 220 10 C260 0, 280 15, 300 10"
      stroke="hsl(var(--primary))"
      strokeWidth="2"
      strokeOpacity="0.2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    />
  </svg>
);

/** Section divider with design-tool aesthetic */
export const DesignDivider = ({ label }: { label?: string }) => (
  <div className="flex items-center gap-4 my-2">
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    {label && (
      <span className="font-mono text-[10px] text-primary/30 uppercase tracking-widest">{label}</span>
    )}
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
  </div>
);
