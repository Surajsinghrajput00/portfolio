import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionProps { id: string; title: string; children: ReactNode }

export function Section({ id, title, children }: SectionProps) {
  return (
    <motion.section
      id={id}
      className="py-16 lg:py-28"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
    >
      <h2 className="mb-8 text-3xl font-semibold lg:text-4xl">{title}</h2>
      {children}
    </motion.section>
  );
}
