import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface Props { children: ReactNode; delay?: number; y?: number; className?: string }

/** Fades + slides content in once when it scrolls into view. */
export function Reveal({ children, delay = 0, y = 60, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
