import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { FOOTER, NAV, PROFILE, gmailCompose } from "../data";
import { useGoTo } from "./Dock";
import { GitHubIcon, LinkedInIcon } from "./icons";

const label = "font-mono text-[11px] uppercase tracking-[0.2em] text-subtle";

export default function Footer() {
  const goTo = useGoTo();
  const mail = gmailCompose(PROFILE.email);

  const elsewhere = [
    { label: "GitHub", href: PROFILE.github, icon: <GitHubIcon size={18} /> },
    { label: "LinkedIn", href: PROFILE.linkedin, icon: <LinkedInIcon size={18} /> },
    { label: "Email", href: mail, icon: <Mail className="size-[18px]" strokeWidth={1.6} /> },
    { label: "Resume", href: PROFILE.resume, icon: <FileText className="size-[18px]" strokeWidth={1.6} /> },
  ];

  return (
    <footer id="contact" className="border-t border-line bg-band pt-24 pb-36">
      <div className="mx-auto w-full max-w-3xl px-4 md:px-6 lg:px-0">
        <div className="mx-auto max-w-[728px]">
          <div className="grid gap-6 md:grid-cols-[1fr_250px] md:items-end">
            <div>
              <p className={label}>{FOOTER.label}</p>
              <a href={mail} target="_blank" rel="noreferrer" className="group mt-3 inline-flex items-start gap-1 text-fg">
                <span className="relative text-5xl leading-tight tracking-tight md:text-[68px]">
                  {FOOTER.cta}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-fg transition-transform duration-300 group-hover:scale-x-100" />
                </span>
                <ArrowUpRight
                  className="mt-1 size-6 text-subtle transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
            <p className="text-[13px] leading-6 text-muted/80 md:mb-2">{FOOTER.blurb}</p>
          </div>

          <div className="mt-14 h-px bg-line" />

          <div className="mt-16 grid gap-10 md:grid-cols-[1fr_250px]">
            <nav aria-label="Explore">
              <p className={label}>Explore</p>
              <ul className="mt-4 flex max-w-[320px] flex-wrap gap-x-4 gap-y-3 text-[13px] text-muted">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <button type="button" onClick={() => goTo(n.id)} className="transition-colors hover:text-fg">
                      {n.label}
                    </button>
                  </li>
                ))}
                <li>
                  <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">
                    Resume
                  </a>
                </li>
              </ul>
            </nav>
            <div>
              <p className={label}>Elsewhere</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {elsewhere.map((e) => (
                  <li key={e.label}>
                    <a
                      href={e.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={e.label}
                      title={e.label}
                      className="grid size-10 place-items-center rounded-md border border-line bg-chip text-fg/75 transition-colors hover:text-fg"
                    >
                      {e.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-subtle md:flex-row md:justify-between">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. {FOOTER.rights}
            </span>
            <span>
              {FOOTER.signoff} <span className="hidden md:inline">· Press ⌘K to navigate</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
