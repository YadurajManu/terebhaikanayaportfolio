import { useEffect, useRef } from "react";

export default function CountUp({ value }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !window.IntersectionObserver) return;
    const target = Number(value.replace(/\D/g, ""));
    const suffix = value.match(/[^0-9]*$/)[0];
    let frame;
    function finish() {
      cancelAnimationFrame(frame);
      el.textContent = value;
      observer.disconnect();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now) {
        const progress = Math.min(1, Math.max(0, now - start) / 1000);
        const current = Math.floor(target * (1 - (1 - progress) ** 3));
        el.textContent = current.toLocaleString("en-US", { minimumIntegerDigits: value.startsWith("0") ? 2 : 1 }) + suffix;
        if (progress < 1) frame = requestAnimationFrame(tick);
        else finish();
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: .4 });
    observer.observe(el);
    reduced.addEventListener("change", finish);
    return () => {
      finish();
      reduced.removeEventListener("change", finish);
    };
  }, [value]);
  return <><span className="sr-only">{value}</span><span ref={ref} aria-hidden="true" className="inline-block tabular-nums">{value}</span></>;
}
