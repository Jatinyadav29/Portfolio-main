import { Sprout } from "lucide-react";
import { LEARNING } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Learning() {
  return (
    <Reveal as="section" id="learning" className="mt-14 scroll-mt-6">
      <SectionHeading icon={Sprout}>Currently Learning</SectionHeading>
      <ul className="flex flex-wrap gap-2">
        {LEARNING.map((l) => (
          <li
            key={l}
            className="rounded-full border border-dashed border-fg/20 bg-chip px-3.5 py-1.5 text-[13px] text-muted transition-colors hover:border-select hover:text-fg"
          >
            {l}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
