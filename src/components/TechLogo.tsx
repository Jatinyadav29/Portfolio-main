import type { Tech } from "./TechIcons";

/** Brand logo from simple-icons. Very dark brand colors follow the text color so they stay visible. */
export default function TechLogo({ tech, className = "size-5" }: { tech: Tech; className?: string }) {
  if (!tech.icon) {
    return (
      <span className={`${className} grid place-items-center rounded-full bg-fg`} aria-hidden="true">
        <span className="text-[6px] font-bold leading-none tracking-tight text-bg">{tech.glyph}</span>
      </span>
    );
  }
  const hex = tech.icon.hex;
  const dark = parseInt(hex.slice(0, 2), 16) + parseInt(hex.slice(2, 4), 16) + parseInt(hex.slice(4, 6), 16) < 90;
  return (
    <svg viewBox="0 0 24 24" className={className} fill={dark ? "currentColor" : `#${hex}`} aria-hidden="true">
      <path d={tech.icon.path} />
    </svg>
  );
}
