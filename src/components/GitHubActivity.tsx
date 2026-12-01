import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data";
import { GitHubIcon } from "./icons";
import Reveal from "./Reveal";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const LEVEL = ["var(--heat-0)", "var(--heat-1)", "var(--heat-2)", "var(--heat-3)", "var(--heat-4)"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CELL = 11;
const GAP = 3;

export default function GitHubActivity() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  // On narrow screens the graph overflows: start scrolled to the most recent weeks.
  useEffect(() => {
    const el = scroller.current;
    if (el && days) el.scrollLeft = el.scrollWidth;
  }, [days]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.handle}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { total: Record<string, number>; contributions: Day[] }) => {
        setDays(d.contributions);
        setTotal(d.total.lastYear ?? Object.values(d.total)[0] ?? 0);
      })
      .catch((e) => {
        if (e?.name !== "AbortError") setFailed(true);
      });
    return () => ctrl.abort();
  }, []);

  // pad to start on Sunday so columns are weeks
  const cells: (Day | null)[] = [];
  if (days?.length) {
    const pad = new Date(days[0].date).getDay();
    for (let i = 0; i < pad; i++) cells.push(null);
    cells.push(...days);
  }
  const weeks = Math.ceil((cells.length || 371) / 7);

  // month label at the first week that starts a new month
  const labels: { col: number; text: string }[] = [];
  if (days) {
    let last = -1;
    for (let w = 0; w < weeks; w++) {
      const d = cells.slice(w * 7, w * 7 + 7).find(Boolean);
      if (!d) continue;
      const m = new Date(d.date).getMonth();
      if (m !== last) {
        // skip labels that would collide with the previous one or run off the end
        const prev = labels[labels.length - 1];
        if (w < weeks - 2 && (!prev || w - prev.col >= 3)) labels.push({ col: w, text: MONTHS[m] });
        else if (prev && w - prev.col < 3 && prev.col === 0) labels[labels.length - 1] = { col: w, text: MONTHS[m] };
        last = m;
      }
    }
  }

  return (
    <Reveal as="section" id="activity" className="mt-14 scroll-mt-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2.5 font-serif text-4xl italic leading-none tracking-tight text-fg">
            <GitHubIcon size={20} />
            GitHub Activity
          </h2>
          <p className="mt-2 text-sm text-muted">
            <span className="font-semibold text-fg">{PROFILE.handle}</span>'s proof of progress
          </p>
        </div>
        <div className="flex flex-col items-end gap-2 text-right">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 whitespace-nowrap text-[15px] font-medium text-fg"
          >
            View Profile
            <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
          </a>
          <p className="hidden text-xs text-subtle sm:block">
            {total !== null ? (
              <>
                <span className="font-semibold text-fg">{total.toLocaleString()}</span> contributions in the last year
              </>
            ) : failed ? null : (
              "Loading…"
            )}
          </p>
        </div>
      </div>

      {failed ? (
        <p className="text-sm text-muted">
          Couldn&apos;t load the graph right now.{" "}
          <a className="underline underline-offset-4 hover:text-fg" href={PROFILE.github} target="_blank" rel="noreferrer">
            See it on GitHub
          </a>
          .
        </p>
      ) : (
        <>
          <div ref={scroller} className="overflow-x-auto pb-2 [scrollbar-width:none]">
            <div className="mx-auto w-max">
              <div className="relative mt-8 mb-1.5 h-4 text-[11px] text-subtle" style={{ width: weeks * (CELL + GAP) }}>
                {labels.map((l) => (
                  <span key={`${l.col}-${l.text}`} className="absolute" style={{ left: l.col * (CELL + GAP) }}>
                    {l.text}
                  </span>
                ))}
              </div>
              <div
                className="grid grid-flow-col"
                style={{ gap: GAP, gridTemplateRows: `repeat(7, ${CELL}px)`, gridTemplateColumns: `repeat(${weeks}, ${CELL}px)` }}
              >
                {days
                  ? cells.map((d, i) =>
                      d ? (
                        <span
                          key={d.date}
                          title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                          className="rounded-full"
                          style={{ background: LEVEL[d.level] }}
                        />
                      ) : (
                        <span key={`pad-${i}`} />
                      ),
                    )
                  : Array.from({ length: 371 }, (_, i) => (
                      <span key={i} className="animate-pulse rounded-full" style={{ background: LEVEL[0] }} />
                    ))}
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-subtle">
            Less
            {LEVEL.map((c) => (
              <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
            ))}
            More
          </div>
        </>
      )}
    </Reveal>
  );
}
