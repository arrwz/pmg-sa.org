import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 32, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 1.1, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

export const Overline = ({ children, light = false }) => (
  <div className={`flex items-center gap-4 text-xs tracking-[0.3em] uppercase ${light ? "text-[#C9A34A]" : "text-[#35204F]"}`}>
    <span className="h-px w-10 bg-current opacity-70" />
    <span>{children}</span>
  </div>
);
