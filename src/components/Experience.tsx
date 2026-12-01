import { Briefcase, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EXPERIENCE, type Experience as Exp } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Entry({ item }: { item: Exp }) {
  const [open, setOpen] = useState(false);
  const expandable = item.points.length > 0;
  return (
    <li className="relative pl-7">
      <span
        className={`absolute top-2 -left-[4.5px] size-2 rounded-full ${item.kind === "work" ? "bg-[#6b6b6b]" : "border border-[#6b6b6b] bg-bg"}`}
        aria-hidden="true"
      />
      <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
        {expandable ? (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="group flex items-center gap-1.5 text-left text-base font-bold text-fg"
          >
            {item.role}
            <ChevronDown
              className={`size-4 text-subtle transition duration-200 group-hover:text-fg group-hover:opacity-100 group-focus-visible:opacity-100 ${open ? "rotate-180 opacity-100" : "md:opacity-0"}`}
              aria-hidden="true"
            />
          </button>
        ) : (
          <h3 className="text-base font-bold text-fg">{item.role}</h3>
        )}
        <span className="shrink-0 text-[13px] text-subtle">{item.period}</span>
      </div>
      <p className="mt-1 text-[13px] text-muted">{item.org}</p>
      <p className="mt-3 text-sm leading-6 text-muted/80">{item.detail}</p>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            {item.points.map((p) => (
              <li key={p} className="mt-2 flex gap-2 text-sm leading-6 text-muted">
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                {p}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Experience() {
  return (
    <Reveal as="section" id="experience" className="mt-16 scroll-mt-6">
      <SectionHeading icon={Briefcase}>Experience</SectionHeading>
      <ol className="ml-1 space-y-8 border-l border-rail py-1">
        {EXPERIENCE.map((item) => (
          <Entry key={item.role} item={item} />
        ))}
      </ol>
    </Reveal>
  );
}
