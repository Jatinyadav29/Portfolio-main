import type { Status } from "../data";

const TONES = {
  green: "border-green-500 bg-green-300/20 text-green-200 light:text-green-800",
  amber: "border-amber-500 bg-amber-300/20 text-amber-200 light:text-amber-800",
  red: "border-red-500 bg-red-300/20 text-red-200 light:text-red-800",
};
const DOTS = { green: "bg-green-500", amber: "bg-amber-500", red: "bg-red-500" };

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-[6px] text-[13px] leading-none font-medium whitespace-nowrap ${TONES[status.tone]}`}
    >
      <span className={`size-1.5 rounded-full ${DOTS[status.tone]}`} aria-hidden="true" />
      {status.label}
    </span>
  );
}
