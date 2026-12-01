import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export default function SectionHeading({
  icon: Icon,
  children,
  right,
  as: Tag = "h2",
}: {
  icon: LucideIcon;
  children: ReactNode;
  right?: ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <Tag className="flex items-center gap-2.5 font-serif text-4xl italic leading-none tracking-tight text-fg">
        <Icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        {children}
      </Tag>
      {right}
    </div>
  );
}
