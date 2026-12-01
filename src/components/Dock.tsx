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

const item =
  "relative grid size-10 place-items-center rounded-full outline-offset-0 transition-colors duration-200 hover:bg-fg/[0.07] hover:text-fg";

function DockItem({ label, active, onClick, children }: { label: string; active?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <div className="group relative">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        aria-current={active || undefined}
        className={`${item} ${active ? "text-fg" : "text-subtle"}`}
      >
        {active && (
          <motion.span
            layoutId="dock-active"
            className="absolute inset-0 rounded-full bg-fg/[0.09]"
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            aria-hidden="true"
          />
        )}
        <span className="relative">{children}</span>
      </button>
      <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 rounded-md border border-line bg-bg px-2 py-1 text-xs whitespace-nowrap text-fg opacity-0 shadow-sm transition duration-150 group-hover:translate-y-0 group-hover:opacity-100">
        {label}
      </span>
    </div>
  );
}

export default function Dock() {
  const { theme, toggleTheme } = useTheme();
  const goTo = useGoTo();
  const active = useActiveSection();
  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 scale-[0.9] items-center gap-1 rounded-full border border-line bg-card/75 p-1.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl md:bottom-8 md:scale-100"
    >
      {NAV.map((n) => {
        const Icon = ICONS[n.id];
        return (
          <DockItem key={n.id} label={n.label} active={active === n.id} onClick={() => goTo(n.id)}>
            <Icon className="size-[18px]" strokeWidth={1.7} />
          </DockItem>
        );
      })}
      <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
      <DockItem label={theme === "dark" ? "Light mode" : "Dark mode"} onClick={toggleTheme}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            className="block"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {theme === "dark" ? <Sun className="size-[18px]" strokeWidth={1.7} /> : <Moon className="size-[18px]" strokeWidth={1.7} />}
          </motion.span>
        </AnimatePresence>
      </DockItem>
    </nav>
  );
}
