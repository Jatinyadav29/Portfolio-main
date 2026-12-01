import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { reducedMotion } from "../lib";

const Handle = ({ className }: { className: string }) => (
  <span className={`absolute size-[5px] border border-select bg-bg ${className}`} aria-hidden="true" />
);

/** Active word sits in a Figma-style selection box that springs to fit each new word. */
export default function RoleRotator({ roles, interval = 2500 }: { roles: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reducedMotion || roles.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), interval);
    return () => clearInterval(id);
  }, [roles.length, interval]);

  return (
    <motion.span
      layout
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      className="relative inline-flex border border-select px-2 align-bottom"
    >
      <Handle className="-top-[3px] -left-[3px]" />
      <Handle className="-top-[3px] -right-[3px]" />
      <Handle className="-bottom-[3px] -left-[3px]" />
      <Handle className="-right-[3px] -bottom-[3px]" />
      <span className="sr-only">{roles.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={roles[i]}
          aria-hidden="true"
          className="block whitespace-nowrap text-fg"
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
