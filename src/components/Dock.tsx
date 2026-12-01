import { Activity, Briefcase, FolderOpen, House, Mail, Moon, Sun, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { NAV, type NavId } from "../data";
import { scrollToId } from "../lib";
import { useTheme } from "../theme";

const ICONS: Record<NavId, LucideIcon> = {
  top: House,
  projects: FolderOpen,
  experience: Briefcase,
  activity: Activity,
  contact: Mail,
};

/** Go to a home-page section from any route. */
export function useGoTo() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (id: string) => {
    if (pathname !== "/") navigate(id === "top" ? "/" : `/#${id}`);
    else scrollToId(id);
  };
}

function useActiveSection() {
  const { pathname } = useLocation();
  const [active, setActive] = useState<NavId>("top");
  useEffect(() => {
    if (pathname !== "/") return setActive("projects");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = innerHeight * 0.45;
        let current: NavId = "top";
        for (const { id } of NAV.slice(1)) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < line) current = id;
        }
        setActive(current);
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
    };
  }, [pathname]);
  return active;
}

function DockButton({ label, active, onClick, children }: { label: string; active?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <div className="group relative">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        aria-current={active || undefined}
        className={`grid size-10 place-items-center rounded-2xl bg-dock-btn shadow-[inset_1px_1px_4px_rgba(0,0,0,0.1)] transition duration-200 hover:scale-110 hover:text-fg ${active ? "text-fg" : "text-dock-icon"}`}
      >
        {children}
      </button>
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 rounded-md border border-line bg-dock px-2 py-1 text-xs whitespace-nowrap text-fg opacity-0 transition duration-150 group-hover:translate-y-0 group-hover:opacity-100">
        {label}
      </span>
      {active && <span className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-fg/70" aria-hidden="true" />}
    </div>
  );
}

export default function Dock() {
  const { theme, toggleTheme } = useTheme();
  const [spin, setSpin] = useState(0);
  const goTo = useGoTo();
  const active = useActiveSection();
  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-4 left-1/2 z-50 flex h-14 -translate-x-1/2 scale-[0.85] items-center gap-3 rounded-3xl bg-dock p-2 ring-1 ring-dock-ring md:bottom-8 md:scale-100"
    >
      {NAV.map((n) => {
        const Icon = ICONS[n.id];
        return (
          <DockButton key={n.id} label={n.label} active={active === n.id} onClick={() => goTo(n.id)}>
            <Icon className="size-5" strokeWidth={1.6} />
          </DockButton>
        );
      })}
      <span className="h-7 w-px bg-dock-ring" aria-hidden="true" />
      <DockButton
        label={theme === "dark" ? "Light mode" : "Dark mode"}
        onClick={() => {
          setSpin((s) => s + 1);
          toggleTheme();
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`${theme}-${spin}`}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {theme === "dark" ? <Sun className="size-5" strokeWidth={1.6} /> : <Moon className="size-5" strokeWidth={1.6} />}
          </motion.span>
        </AnimatePresence>
      </DockButton>
    </nav>
  );
}
