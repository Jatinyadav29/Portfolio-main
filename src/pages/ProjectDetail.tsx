import { ArrowLeft, ArrowRight, ArrowUpRight, Check, FolderOpen, Images, Layers, ScrollText } from "lucide-react";
import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router";
import { GitHubIcon } from "../components/icons";
import { Thumb } from "../components/Projects";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";
import { findTech } from "../components/TechIcons";
import TechLogo from "../components/TechLogo";
import { PROJECTS, getProject } from "../data";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <Navigate to="/#projects" replace />;

  const index = PROJECTS.indexOf(project);
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main className="pt-20 md:pt-16">
      {/* header */}
      <Reveal>
        <Link to="/#projects" className="group inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors hover:text-fg">
          <ArrowLeft className="size-4 transition group-hover:-translate-x-0.5" strokeWidth={1.75} />
          Back to projects
        </Link>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs text-subtle">{project.tag}</p>
            <h1 className="mt-2 font-serif text-5xl italic leading-none tracking-tight md:text-6xl">{project.name}</h1>
          </div>
          <StatusBadge status={project.status} />
        </div>

        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-fg/85 md:text-base">{project.brief}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-md bg-fg px-3.5 py-2 text-[13px] font-medium text-bg transition-opacity hover:opacity-90"
            >
              Live site
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
            </a>
          )}
          {project.repos.map((r) => (
            <a
              key={r.href}
              href={r.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-chip px-3.5 py-2 text-[13px] text-fg/85 transition-colors hover:bg-card-hover hover:text-fg"
            >
              <GitHubIcon size={15} /> {r.label}
            </a>
          ))}
        </div>
      </Reveal>

      {/* demo video */}
      <Reveal delay={0.05} className="mt-10">
        {project.media.video ? (
          <div className="overflow-hidden rounded-xl border border-line bg-chip">
            <video
              className="block aspect-video w-full object-cover"
              src={project.media.video}
              poster={project.media.cover}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              aria-label={`${project.name} demo`}
            />
          </div>
        ) : (
          <Thumb project={project} className="aspect-video" />
        )}
      </Reveal>

      <Block icon={ScrollText} title="Overview">
        <p className="text-[15px] leading-7 text-muted">{project.summary}</p>
      </Block>

      <Block icon={Check} title="What I built">
        <ul className="space-y-3">
          {project.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-[15px] leading-7 text-muted">
              <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-select" aria-hidden="true" />
              {pt}
            </li>
          ))}
        </ul>
      </Block>

      <Block icon={Layers} title="Stack">
        <ul className="flex flex-wrap gap-2.5">
          {project.stack.map((s) => {
            const tech = findTech(s);
            return (
              <li key={s} className="flex h-10 items-center gap-2 rounded-full border border-line bg-chip px-4 text-sm font-medium text-muted">
                <TechLogo tech={tech} className="size-5 text-fg" />
                {s}
              </li>
            );
          })}
        </ul>
      </Block>

      {project.media.images.length > 0 && (
        <Block icon={Images} title="Screenshots">
          <div className="grid gap-4 sm:grid-cols-2">
            {project.media.images.map((src, i) => (
              <div
                key={src}
                className={`overflow-hidden rounded-xl border border-line bg-chip ${project.media.images.length % 2 === 1 && i === 0 ? "sm:col-span-2" : ""}`}
              >
                <img src={src} alt={`${project.name} screenshot ${i + 1}`} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
              </div>
            ))}
          </div>
        </Block>
      )}

      {/* prev / next */}
      {PROJECTS.length > 1 && (
        <Reveal className="mt-16 mb-20">
          <SectionHeading icon={FolderOpen} as="h2">
            More projects
          </SectionHeading>
          <div className="grid grid-cols-2 gap-3">
            <Pager to={prev.slug} name={prev.name} tag={prev.tag} dir="prev" />
            <Pager to={next.slug} name={next.name} tag={next.tag} dir="next" />
          </div>
        </Reveal>
      )}
    </main>
  );
}

function Block({ icon, title, children }: { icon: typeof Check; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" className="mt-14">
      <SectionHeading icon={icon}>{title}</SectionHeading>
      {children}
    </Reveal>
  );
}

function Pager({ to, name, tag, dir }: { to: string; name: string; tag: string; dir: "prev" | "next" }) {
  const Arrow = dir === "prev" ? ArrowLeft : ArrowRight;
  return (
    <Link
      to={`/projects/${to}`}
      className={`group rounded-xl border border-line bg-card px-5 py-4 transition-colors hover:bg-card-hover ${dir === "next" ? "text-right" : ""}`}
    >
      <span className={`flex items-center gap-1 text-xs text-subtle ${dir === "next" ? "justify-end" : ""}`}>
        {dir === "prev" && <Arrow className="size-3.5 transition group-hover:-translate-x-0.5" />}
        {dir === "prev" ? "Previous" : "Next"}
        {dir === "next" && <Arrow className="size-3.5 transition group-hover:translate-x-0.5" />}
      </span>
      <span className="mt-1 block truncate font-serif text-2xl italic text-fg">{name}</span>
      <span className="block truncate text-xs text-subtle">{tag}</span>
    </Link>
  );
}
