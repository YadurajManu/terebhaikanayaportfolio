export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  return true;
}

export function projectIdFromHash(hash = window.location.hash) {
  const match = /^#project\/([a-z0-9-]+)$/.exec(hash);
  return match ? match[1] : null;
}
