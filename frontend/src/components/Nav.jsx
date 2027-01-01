import Christmas from "./Christmas";
import { useEffect, useRef, useState } from "react";
import { Command, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import AmbientAudio from "./AmbientAudio";
import TimeOnSite from "./TimeOnSite";
import { scrollToSection } from "../lib/scroll";

const LINKS = [
  { id: "experience", label: "experience" },
  { id: "now-building", label: "fleet os" },
  { id: "projects", label: "projects" },
  { id: "research", label: "research" },
  { id: "about", label: "about" },
  { id: "stack", label: "stack" },
  { id: "contact", label: "contact" },
];

export default function Nav({ onOpenPalette }) {
  const sentinel = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    setOpen(false);
    const next = id === "hero" ? `${window.location.pathname}${window.location.search}` : `#${id}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next && window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", next);
    }
    scrollToSection(id);
  };

  return (
    <>
    <span ref={sentinel} aria-hidden="true" className="pointer-events-none absolute top-6 h-px w-px" />
    <header
      data-testid="site-nav"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(100%-1.5rem,920px)] transition-all duration-300"
    >
      <div
        className={`flex items-center justify-between rounded-full border px-3 md:px-4 py-2 backdrop-blur-xl ${
          scrolled
            ? "border-white/10 bg-black/60 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_8px_30px_rgba(0,0,0,0.5)]"
            : "border-white/5 bg-black/30"
        }`}
      >
        <button
          data-testid="nav-logo"
          onClick={() => handleClick("hero")}
          className="font-mono text-sm text-white hover:text-[var(--accent)] transition-colors flex items-center gap-2 px-1"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
          yaduraj
          <span className="text-zinc-600 hidden sm:inline">/</span>
          <span className="text-zinc-500 hidden sm:inline">v1</span>
        </button>

        <nav className="hidden lg:flex items-center gap-0.5">
          {LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-${l.id}`}
              onClick={() => handleClick(l.id)}
              className="font-mono text-xs text-zinc-400 hover:text-white px-2.5 py-1.5 rounded-full transition-colors hover:bg-white/5"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <TimeOnSite />
          <button
            data-testid="nav-command-palette"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-2 h-8 px-3 rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/20 transition-colors font-mono text-[11px] ml-1"
            title="open command palette"
          >
            <Command size={11} />
            <span>K</span>
          </button>
          <Christmas />
          <AmbientAudio />
          <ThemeToggle />
          <button
            data-testid="nav-mobile-toggle"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-1.5 text-zinc-300 hover:text-white"
            aria-label="toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="nav-mobile-menu"
          className="lg:hidden mt-2 rounded-2xl border border-white/10 bg-black/80 backdrop-blur-xl p-2"
        >
          {LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-mobile-${l.id}`}
              onClick={() => handleClick(l.id)}
              className="block w-full text-left font-mono text-sm text-zinc-300 hover:text-white px-4 py-3 rounded-xl hover:bg-white/5"
            >
              ./{l.label}
            </button>
          ))}
        </div>
      )}
    </header>
    </>
  );
}
