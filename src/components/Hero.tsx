import { BadgeCheck, FileText, Mail, Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PROFILE, gmailCompose } from "../data";
import { useTheme } from "../theme";
import { GitHubIcon, LinkedInIcon } from "./icons";
import Reveal from "./Reveal";
import RoleRotator from "./RoleRotator";

const roundBtn =
  "grid size-9 place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-fg/25 hover:text-fg";

/** Hand-drawn curved arrow for the "Hire me" note. */
function ScribbleArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 70" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M8 4 C 4 26, 22 52, 72 62" />
      <path d="M2 14 L 8 4 L 15 12" />
    </svg>
  );
}

/** Terminal prompt with a blinking caret, an orbiting progress arc and a twinkling spark. */
function BuildingMark() {
  return (
    <span className="relative grid size-11 shrink-0 place-items-center" aria-hidden="true">
      <span className="building-orbit absolute -inset-[3px] rounded-full" />
      <span className="grid size-11 place-items-center rounded-full bg-fg text-bg">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8.5 9.5 12 6 15.5" />
          <path className="building-caret" d="M12.5 16h5" />
        </svg>
      </span>
      <svg viewBox="0 0 24 24" className="building-spark absolute -top-1 -right-1 size-3.5 text-select" fill="currentColor">
        <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
      </svg>
    </span>
  );
}

export default function Hero() {
  const { theme, toggleTheme } = useTheme();
  const [bannerOk, setBannerOk] = useState(true);
  const [photoOk, setPhotoOk] = useState(true);
  const video = useRef<HTMLVideoElement>(null);

  // Some browsers ignore autoplay when React sets `muted` only as a property.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);

  const socials = [
    { label: "GitHub", href: PROFILE.github, icon: <GitHubIcon size={24} /> },
    { label: "LinkedIn", href: PROFILE.linkedin, icon: <LinkedInIcon size={24} /> },
    { label: "Email", href: gmailCompose(PROFILE.email), icon: <Mail className="size-6" strokeWidth={1.6} /> },
  ];

  return (
    <section aria-label="Profile">
      {/* banner */}
      <div className="relative mt-16 h-[180px] overflow-hidden rounded-2xl bg-linear-to-br from-fg/10 via-fg/5 to-fg/10 md:mt-10 md:h-80">
        <img src="/banner.jpg" alt="" className="absolute inset-0 size-full object-cover" aria-hidden="true" />
        {bannerOk && (
          <video
            ref={video}
            src="/banner.mp4"
            poster="/banner.jpg"
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setBannerOk(false)}
          />
        )}
      </div>

      {/* avatar row */}
      <div className="relative flex flex-wrap items-end justify-between gap-x-3 gap-y-3">
        <div className="relative flex items-end gap-3">
          <div className="relative -mt-12 ml-4 md:-mt-20 md:ml-10">
            <div className="relative grid size-24 place-items-center overflow-hidden rounded-full bg-fill ring-4 ring-bg md:size-[140px]">
              {photoOk ? (
                <img
                  src="/profile.png"
                  alt={PROFILE.name}
                  className="absolute inset-0 size-full scale-[1.4] object-cover"
                  // crop so the face sits at the circle centre, then zoom around the face itself
                  style={{ objectPosition: "50% 41%", transformOrigin: "51.5% 47%" }}
                  onError={() => setPhotoOk(false)}
                />
              ) : (
                <span className="font-serif text-4xl italic text-muted md:text-6xl">{PROFILE.initials}</span>
              )}
            </div>

            {/* handwritten note, desktop only */}
            <div className="pointer-events-none absolute -top-2 -left-[150px] hidden select-none lg:block" aria-hidden="true">
              <span className="block -rotate-[8deg] font-hand text-2xl uppercase tracking-wide text-muted">{PROFILE.note}</span>
              <ScribbleArrow className="ml-9 h-[60px] w-[70px] text-muted" />
            </div>
          </div>

          <div className="mb-1 flex gap-2 md:mb-2">
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" className={roundBtn} aria-label="Open resume (PDF) in a new tab" title="Resume">
              <FileText className="size-4" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className={`${roundBtn} overflow-hidden`}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === "dark" ? <Sun className="size-4" strokeWidth={1.75} /> : <Moon className="size-4" strokeWidth={1.75} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        <span className="mb-1 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-chip px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-fg md:mb-2 md:text-sm">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green-500" />
          </span>
          {PROFILE.availability}
        </span>
      </div>

      <Reveal className="mt-4">
        <h1 className="flex items-center gap-2 font-serif text-3xl italic leading-tight tracking-tight text-fg">
          {PROFILE.name}
          <BadgeCheck className="size-5 fill-select text-bg" strokeWidth={2} aria-label="Verified" />
        </h1>

        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2 text-lg leading-8 text-subtle md:text-xl">
          <span>I'm a</span>
          <RoleRotator roles={PROFILE.rotatingRoles} />
          <span className="whitespace-nowrap">
            &amp; <span className="ml-1 font-semibold text-fg">{PROFILE.staticRole}</span>
          </span>
        </p>

        <p className="mt-2 text-[15px] text-fg/90 md:text-base">{PROFILE.tagline}</p>

        <ul className="mt-4 flex items-center gap-4">
          {socials.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="block text-fg/75 transition-colors duration-200 hover:text-fg"
              >
                {icon}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-4 inline-flex items-center gap-3">
          <BuildingMark />
          <span className="flex flex-col leading-tight">
            <span className="text-[11px] text-subtle">{PROFILE.building.label}</span>
            <span className="text-sm font-medium text-fg">{PROFILE.building.title}</span>
            <span className="text-xs text-subtle">{PROFILE.building.detail}</span>
          </span>
        </div>
      </Reveal>
    </section>
  );
}
