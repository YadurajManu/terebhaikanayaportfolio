import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
const ToastHost = lazy(() => import("./components/ToastHost"));
import Nav from "./components/Nav";
import Hero from "./components/Hero";
const About = lazy(() => import("./components/About"));
const NowBuilding = lazy(() => import("./components/NowBuilding"));
const Experience = lazy(() => import("./components/Experience"));
const Projects = lazy(() => import("./components/Projects"));
const Research = lazy(() => import("./components/Research"));
const Stack = lazy(() => import("./components/Stack"));
const Contact = lazy(() => import("./components/Contact"));
import Stats from "./components/Stats";
import Footer from "./components/Footer";
const CommandPalette = lazy(() => import("./components/CommandPalette"));
import ProjectModal from "./components/ProjectModal";
import { flushSync } from "react-dom";
import CursorSpotlight from "./components/CursorSpotlight";
import BootScreen, { shouldPlayIntro } from "./components/BootScreen";
const NotFound = lazy(() => import("./pages/NotFound"));
import { ThemeProvider } from "./contexts/ThemeContext";
import { NOW_BUILDING, PROJECTS } from "./data/portfolio";
import { projectIdFromHash, scrollToSection } from "./lib/scroll";

function findProject(id) {
  if (!id) return null;
  if (NOW_BUILDING.id === id) return NOW_BUILDING;
  return PROJECTS.find((project) => project.id === id) || null;
}

function HomePage() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [booted, setBooted] = useState(() => !shouldPlayIntro());
  const activeProjectRef = useRef(null);
  activeProjectRef.current = activeProject;

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === "/" && tag !== "input" && tag !== "textarea" && !e.target?.isContentEditable) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const playIntro = () => {
    try { sessionStorage.removeItem("yr-booted"); } catch { /* Storage may be unavailable. */ }
    window.scrollTo({ top: 0, behavior: "instant" });
    setBooted(false);
  };

  const transitionProject = (next) => {
    const id = (next || activeProjectRef.current)?.id;
    const source = [...document.querySelectorAll('[data-project-cover]')].find(el =>
      el.dataset.projectCover === id && !el.closest('[role="dialog"]') && el.getBoundingClientRect().width > 0);
    const update = () => flushSync(() => setActiveProject(next));
    if (!document.startViewTransition || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !source) { update(); return; }
    if (next) source.style.viewTransitionName = 'project-art';
    const transition = document.startViewTransition(() => {
      source.style.viewTransitionName = next ? '' : 'project-art';
      update();
    });
    transition.ready?.catch(() => {});
    transition.updateCallbackDone?.catch(() => {});
    transition.finished.catch(() => {}).finally(() => { source.style.viewTransitionName = ''; });
  };

  const openProject = (project) => {
    if (!project) return;
    const nextHash = `#project/${project.id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState({ portfolioProject: project.id }, "", nextHash);
    }
    transitionProject(project);
  };

  const closeProject = (open) => {
    if (open) return;
    if (window.history.state?.portfolioProject) {
      window.history.back();
      return;
    }
    if (projectIdFromHash()) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
    transitionProject(null);
  };

  useEffect(() => {
    const syncFromLocation = () => {
      const project = findProject(projectIdFromHash());
      if (project) {
        if (activeProjectRef.current?.id !== project.id) transitionProject(project);
        return;
      }
      if (activeProjectRef.current) transitionProject(null);
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id || !booted) return;
      let tries = 0;
      const attempt = () => {
        if (scrollToSection(id) || tries++ > 40) return;
        window.setTimeout(attempt, 50);
      };
      attempt();
    };
    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, [booted]);

  return (
    <>
      {!booted && <Suspense fallback={null}><BootScreen onDone={() => setBooted(true)} /></Suspense>}
      <CursorSpotlight />
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero onPlayIntro={playIntro} ready={booted} />
        <Stats />
        <Suspense fallback={<section id="experience" className="min-h-screen" />}><Experience /></Suspense>
        <Suspense fallback={<section id="now-building" className="min-h-screen" />}><NowBuilding onOpenProject={openProject} /></Suspense>
        <Suspense fallback={<section id="projects" className="min-h-screen" />}><Projects onOpenProject={openProject} /></Suspense>
        <Suspense fallback={<section id="research" className="min-h-screen" />}><Research /></Suspense>
        <Suspense fallback={<section id="about" className="min-h-screen" />}><About /></Suspense>
        <Suspense fallback={<section id="stack" className="min-h-screen" />}><Stack /></Suspense>
        <Suspense fallback={<section id="contact" className="min-h-screen" />}><Contact /></Suspense>
      </main>
      <Footer />

      {paletteOpen && <Suspense fallback={null}><CommandPalette
        open={paletteOpen}
        setOpen={setPaletteOpen}
        onOpenProject={openProject}
      /></Suspense>}
      {activeProject && <Suspense fallback={null}><ProjectModal
        project={activeProject}
        open={!!activeProject}
        onOpenChange={closeProject}
      /></Suspense>}
    </>
  );
}

function App() {
  const [toasts, setToasts] = useState(false);
  useEffect(() => {
    const onToast = () => setToasts(true);
    window.addEventListener("portfolio:toast", onToast);
    return () => window.removeEventListener("portfolio:toast", onToast);
  }, []);
  return (
    <ThemeProvider>
      <div className="App relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* /cv and /resume are HTTP 308 redirects to the PDF (see vercel.json).
                They never reach the router — a client-side redirect is invisible
                to agents that do not execute JavaScript. */}
            <Route path="*" element={<Suspense fallback={null}><NotFound /></Suspense>} />
          </Routes>
        </BrowserRouter>
        {toasts && <Suspense fallback={null}><ToastHost /></Suspense>}
      </div>
    </ThemeProvider>
  );
}

export default App;
