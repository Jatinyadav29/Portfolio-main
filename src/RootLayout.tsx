import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import CommandPalette from "./components/CommandPalette";
import Dock from "./components/Dock";
import Footer from "./components/Footer";
import Logo from "./components/Logo";
import SeasonCursor from "./components/SeasonCursor";
import { lenis, scrollToId } from "./lib";

export type LayoutCtx = { openPalette: () => void };

export default function RootLayout() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const t = setTimeout(() => scrollToId(id), 80);
      return () => clearTimeout(t);
    }
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-bg text-fg transition-colors duration-300">
      <div className="grain-overlay" aria-hidden="true" />
      <Logo />
      <div className="mx-auto w-full max-w-3xl px-4 md:px-6 lg:px-0">
        <Outlet context={{ openPalette: () => setPaletteOpen(true) } satisfies LayoutCtx} />
      </div>
      <Footer />
      <Dock />
      <SeasonCursor />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
    </div>
  );
}
