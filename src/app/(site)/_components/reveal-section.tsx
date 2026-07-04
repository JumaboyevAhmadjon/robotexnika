"use client";

import { motion } from "motion/react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hoverLift?: boolean;
};

export function RevealSection({ children, className, delay = 0, hoverLift = false }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hoverLift ? { y: -6 } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
