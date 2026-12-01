import { motion } from "motion/react";
import type { ReactNode } from "react";
import { reducedMotion } from "../lib";

/** Fade + 16px slide-up the first time the block scrolls into view. */
export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  /** seconds */
  delay?: number;
  as?: "div" | "section";
  id?: string;
}) {
  if (reducedMotion) {
    const Plain = as;
    return (
      <Plain id={id} className={className}>
        {children}
      </Plain>
    );
  }
  const Comp = as === "section" ? motion.section : motion.div;
  return (
    <Comp
      id={id}
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
    >
      {children}
    </Comp>
  );
}
