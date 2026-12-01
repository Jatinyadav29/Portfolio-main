import { Bot, CodeXml } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { AI_TOOLS, STACK, type Tech } from "./TechIcons";
import TechLogo from "./TechLogo";

function Chip({ tech, hidden }: { tech: Tech; hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="mr-3 flex h-10 shrink-0 items-center gap-2 rounded-full border border-line bg-chip px-4 text-sm font-medium text-subtle transition duration-200 hover:scale-105 hover:text-fg"
    >
      <TechLogo tech={tech} className="size-5 text-fg" />
      {tech.name}
    </li>
  );
}

function Marquee({ items, label, reverse }: { items: Tech[]; label: string; reverse?: boolean }) {
  // repeat short lists so one half is always wider than the column
  const base = items.length < 8 ? [...items, ...items, ...items] : items;
  return (
    <div className="marquee-mask overflow-hidden py-1">
      <ul className={`marquee-track flex w-max ${reverse ? "reverse" : ""}`} aria-label={label}>
        {base.map((t, i) => (
          <Chip key={`a-${i}`} tech={t} hidden={i >= items.length} />
        ))}
        {base.map((t, i) => (
          <Chip key={`b-${i}`} tech={t} hidden />
        ))}
      </ul>
    </div>
  );
}

export default function TechStack() {
  return (
    <>
      <Reveal as="section" id="stack" className="mt-8 scroll-mt-6">
        <SectionHeading icon={CodeXml}>Tech Stack</SectionHeading>
        <Marquee items={STACK} label="Technologies" />
      </Reveal>
      <Reveal as="section" id="ai-tools" className="mt-10 scroll-mt-6">
        <SectionHeading icon={Bot}>AI Platforms</SectionHeading>
        <Marquee items={AI_TOOLS} label="AI platforms and tools" reverse />
      </Reveal>
    </>
  );
}
