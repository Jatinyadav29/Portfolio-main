import { ArrowUpRight, FolderOpen, LayoutGrid, List } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { PROJECTS, type Project } from "../data";
import { reducedMotion } from "../lib";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import StatusBadge from "./StatusBadge";
import { findTech } from "./TechIcons";
import TechLogo from "./TechLogo";

const VIEW_KEY = "projects-view";
function readView(): "grid" | "list" {
  try {
    return localStorage.getItem(VIEW_KEY) === "list" ? "list" : "grid";
  } catch {
    return "grid";
  }
}

/** Cover image; the original preview clip fades in and plays on hover. */
export function Thumb({ project, className = "" }: { project: Project; className?: string }) {
  const [videoOk, setVideoOk] = useState(true);
  const video = useRef<HTMLVideoElement>(null);
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-chip ${className}`}
      onMouseEnter={() => {
        if (!reducedMotion) video.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        const v = video.current;
        if (v) {
          v.pause();
          v.currentTime = 0;
        }
      }}
    >
      <img
        src={project.media.cover}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {videoOk && project.media.video && (
        <video
          ref={video}
          src={project.media.video}
          muted
          loop
          playsInline
          preload="none"
          onError={() => setVideoOk(false)}
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

function StackIcons({ stack }: { stack: string[] }) {
  return (
    <ul className="flex" aria-label="Built with">
      {stack.slice(0, 4).map((name, i) => {
        const tech = findTech(name);
        return (
          <li
            key={name}
            title={tech.name}
            className={`grid size-9 place-items-center rounded-full border border-line bg-card text-fg ring-2 ring-bg ${i ? "-ml-2.5" : ""}`}
          >
            <span className="sr-only">{tech.name}</span>
            <TechLogo tech={tech} className="size-[18px]" />
          </li>
        );
      })}
    </ul>
  );
}

/** ↗ to the live site; sits above the card's stretched link. */
function LiveArrow({ project, className = "" }: { project: Project; className?: string }) {
  const cls = `size-5 shrink-0 transition duration-200 ${className}`;
  if (!project.live) return <ArrowUpRight className={`${cls} text-faint`} strokeWidth={1.75} aria-hidden="true" />;
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name} live site`}
      title="Open live site"
      className="relative z-10 text-subtle hover:text-fg"
    >
      <ArrowUpRight className={`${cls} hover:translate-x-0.5 hover:-translate-y-0.5`} strokeWidth={1.75} />
    </a>
  );
}

function GridCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <Thumb project={project} className="aspect-[16/10]" />
      <div className="mt-6 flex items-start justify-between gap-3">
        <h3 className="font-serif text-3xl italic leading-none tracking-tight text-fg">
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.name}
          </Link>
        </h3>
        <LiveArrow project={project} className="mt-0.5" />
      </div>
      <p className="mt-2 text-xs text-subtle">{project.tag}</p>
      <p className="mt-4 line-clamp-1 text-sm leading-6 text-muted/80">{project.brief}</p>
      <div className="mt-5 flex items-center justify-between">
        <StackIcons stack={project.stack} />
        <StatusBadge status={project.status} />
      </div>
    </article>
  );
}

function ListRow({ project }: { project: Project }) {
  return (
    <article className="group relative flex items-center gap-4 py-3">
      <Thumb project={project} className="aspect-[16/10] w-[120px] shrink-0" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-serif text-2xl italic leading-tight text-fg">
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.name}
          </Link>
        </h3>
        <p className="text-xs text-subtle">{project.tag}</p>
      </div>
      <span className="hidden sm:inline-flex">
        <StatusBadge status={project.status} />
      </span>
      <LiveArrow project={project} />
    </article>
  );
}

export default function Projects() {
  const [view, setViewState] = useState(readView);
  const setView = (v: "grid" | "list") => {
    setViewState(v);
    try {
      localStorage.setItem(VIEW_KEY, v);
    } catch {
      /* storage unavailable */
    }
  };

  const toggle = (
    <div className="flex items-center gap-3" role="group" aria-label="Project layout">
      {(
        [
          ["list", List],
          ["grid", LayoutGrid],
        ] as const
      ).map(([v, Icon]) => (
        <button
          key={v}
          type="button"
          onClick={() => setView(v)}
          aria-label={`${v} view`}
          aria-pressed={view === v}
          className={`transition-colors ${view === v ? "text-fg" : "text-subtle hover:text-muted"}`}
        >
          <Icon className="size-6" strokeWidth={1.5} />
        </button>
      ))}
    </div>
  );

  return (
    <Reveal as="section" id="projects" className="mt-12 scroll-mt-6">
      <SectionHeading icon={FolderOpen} right={toggle}>
        Projects
      </SectionHeading>

      {view === "grid" ? (
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <GridCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <div className="divide-y divide-line">
          {PROJECTS.map((p) => (
            <ListRow key={p.slug} project={p} />
          ))}
        </div>
      )}
    </Reveal>
  );
}
