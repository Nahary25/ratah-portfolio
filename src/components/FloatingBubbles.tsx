import { motion } from "framer-motion";

const bubbles = [
  { size: 6, x: "5%", y: "10%", color: "bg-primary/20", duration: 8, delay: 0 },
  { size: 4, x: "15%", y: "60%", color: "bg-orange/25", duration: 10, delay: 1 },
  { size: 5, x: "25%", y: "30%", color: "bg-accent/20", duration: 9, delay: 0.5 },
  { size: 3, x: "35%", y: "80%", color: "bg-primary/15", duration: 11, delay: 2 },
  { size: 7, x: "45%", y: "20%", color: "bg-orange/15", duration: 12, delay: 0.8 },
  { size: 4, x: "55%", y: "70%", color: "bg-accent/25", duration: 8.5, delay: 1.5 },
  { size: 5, x: "65%", y: "40%", color: "bg-primary/20", duration: 10.5, delay: 0.3 },
  { size: 3, x: "75%", y: "85%", color: "bg-orange/20", duration: 9.5, delay: 2.5 },
  { size: 6, x: "85%", y: "15%", color: "bg-accent/15", duration: 11.5, delay: 1.2 },
  { size: 4, x: "92%", y: "55%", color: "bg-primary/25", duration: 7.5, delay: 0.7 },
  { size: 3, x: "10%", y: "45%", color: "bg-orange/20", duration: 13, delay: 3 },
  { size: 5, x: "50%", y: "90%", color: "bg-accent/20", duration: 10, delay: 1.8 },
  { size: 2, x: "30%", y: "5%", color: "bg-primary/30", duration: 9, delay: 0.2 },
  { size: 3, x: "70%", y: "65%", color: "bg-orange/15", duration: 14, delay: 2.2 },
  { size: 4, x: "80%", y: "35%", color: "bg-accent/25", duration: 8, delay: 1.1 },
  { size: 2, x: "20%", y: "75%", color: "bg-primary/20", duration: 12, delay: 3.5 },
  { size: 3, x: "60%", y: "8%", color: "bg-orange/25", duration: 11, delay: 0.6 },
  { size: 5, x: "40%", y: "50%", color: "bg-accent/15", duration: 9.5, delay: 1.4 },
];

const FloatingBubbles = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {bubbles.map((b, i) => (
      <motion.div
        key={i}
        className={`absolute rounded-full ${b.color} blur-[1px]`}
        style={{ width: b.size, height: b.size, left: b.x, top: b.y }}
        animate={{
          y: [-20, 20, -20],
          x: [-10, 10, -10],
          opacity: [0.4, 0.8, 0.4],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: b.duration,
          repeat: Infinity,
          delay: b.delay,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

export default FloatingBubbles;
