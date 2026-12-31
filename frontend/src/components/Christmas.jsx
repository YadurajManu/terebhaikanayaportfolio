import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Snowflake } from "lucide-react";
import "./Christmas.css";

function season(date) {
  const month = date.getMonth();
  if (month === 11) return date.getDate() <= 26 ? "christmas" : "new-year";
  return month === 0 && date.getDate() <= 7 ? "new-year" : null;
}

function greeting(date) {
  const year = date.getFullYear();
  if (date.getMonth() === 0) return "happy " + year;
  const seconds = Math.ceil((new Date(year + 1, 0, 1) - date) / 1000);
  const clock = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  return Math.floor(seconds / 86400) + "d " + clock.map(n => String(n).padStart(2, "0")).join(":") + " to " + (year + 1);
}

function sprite(frame, holiday) {
  const grid = Array.from({ length: 7 }, () => Array(30).fill(" "));
  function put(x, y, text) {
    grid[y].splice(x, text.length, ...text);
  }
  const windup = frame === 10 || frame === 11;
  const throwing = frame >= 12 && frame <= 15;
  const player = ["  /\\o", " /__\\", frame === 5 ? "[-]-[-]" : "[o]-[o]", " ( u )",
    windup ? "o[###]\\" : throwing ? "/[###]--" : "/[###]\\", "  / \\"];
  player.forEach((row, y) => put(windup ? 0 : 1, y, row));
  if (holiday === "christmas") {
    if (throwing) put(10 + (frame - 12) * 3, [3, 2, 1, 2][frame - 12], "o");
    const face = frame < 16 ? "o,o" : frame < 20 ? "x,x" : frame < 24 ? ">,<" : "^,^";
    if (frame < 16 || frame >= 26) put(20, 1, "_[_]_");
    else if (frame < 19) put(21 + frame - 16, 0, "_[_]_");
    else if (frame >= 24) put(20, 0, "_[_]_");
    put(20, 2, "(" + face + ")");
    put(18, 3, "--( : )--");
    put(19, 4, "(  :  )");
    put(19, 5, "(_____)");
  } else if (frame < 16 || frame >= 27) {
    const lift = frame >= 12 && frame < 16 ? frame - 11 : 0;
    ["  /\\", " |NY|", " |  |", "/|__|\\", "  **"].forEach((row, i) => {
      if (i + 1 >= lift) put(19, i + 1 - lift, row);
    });
  } else {
    const radius = Math.min(3, frame - 15);
    for (let n = 0; n < 12; n++) {
      const angle = n * Math.PI / 6;
      put(21 + Math.round(Math.cos(angle) * radius * 2), Math.round(2.5 + Math.sin(angle) * radius * .8), frame < 23 ? "*" : ".");
    }
    put(21, 2, frame < 22 ? "+" : " ");
  }
  put(0, 6, "_.-".repeat(10));
  return grid.map(row => row.join(""));
}

function Snow() {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    let flakes, width, height, frame, previous = 0;
    function size() {
      width = el.width = el.clientWidth;
      height = el.height = el.clientHeight;
      flakes = Array.from({ length: Math.min(100, Math.round(width * height / 13200)) }, () => ({
        x: Math.random() * width, y: Math.random() * height, depth: Math.random()
      }));
    }
    function draw(time) {
      frame = requestAnimationFrame(draw);
      if (time - previous < 32) return;
      const dt = Math.min(.05, (time - previous) / 1000);
      previous = time;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = document.documentElement.dataset.theme === "light" ? "#5684a8" : "#d9f2ff";
      for (const flake of flakes) {
        flake.x += Math.sin(time / 1150 + flake.depth * 6) * 18 * dt;
        flake.y += (20 + 46 * flake.depth) * dt;
        if (flake.y > height) flake.y = -5;
        ctx.globalAlpha = .2 + .55 * flake.depth;
        if (flake.depth > .89) ctx.fillText("*", flake.x, flake.y);
        else {
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, .5 + flake.depth, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    const observer = new ResizeObserver(size);
    observer.observe(el);
    size();
    frame = requestAnimationFrame(draw);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return <canvas ref={canvas} />;
}

function Scene({ holiday, quiet, visible, sky }) {
  const [frame, setFrame] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const christmas = holiday === "christmas";
  useEffect(() => {
    if (!visible || quiet) return;
    const timer = setInterval(() => setFrame(n => (n + 1) % 32), 170);
    return () => clearInterval(timer);
  }, [visible, quiet]);
  useEffect(() => {
    if (!visible || christmas) return;
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, [visible, christmas]);
  const rows = sprite(quiet ? 0 : frame, holiday);
  return <div className="winter-scene">
    {visible && !quiet && sky && createPortal(<Snow />, sky)}
    <span className="winter-caption">{christmas ? (quiet ? "happy holidays" : "click me to throw") : greeting(now)}</span>
    <pre aria-hidden="true">{rows.map((row, i) => <span key={i}><b>{row.slice(0, 9)}</b>{row.slice(9, 18)}<i>{row.slice(18)}</i>{i < 6 ? "\n" : ""}</span>)}</pre>
    {!quiet && <button type="button" aria-label={christmas ? "Throw a snowball" : "Launch firework"} onClick={() => setFrame(10)} />}
  </div>;
}

export default function Christmas() {
  const [holiday, setHoliday] = useState(() => season(new Date()));
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem("portfolio-snow") !== "off"; } catch { return true; }
  });
  const [visible, setVisible] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [home, setHome] = useState(null);
  useEffect(() => {
    const target = document.getElementById("winter-home");
    setHome(target);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let midnight;
    function sync() {
      clearTimeout(midnight);
      setVisible(inView && !document.hidden);
      setQuiet(media.matches);
      const now = new Date();
      setHoliday(season(now));
      const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      midnight = setTimeout(sync, next - now + 10);
    }
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
    if (target) observer.observe(target);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      clearTimeout(midnight);
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  if (!holiday) return null;
  function toggle() {
    setEnabled(!enabled);
    try { localStorage.setItem("portfolio-snow", enabled ? "off" : "on"); } catch { /* Session only */ }
  }
  return <>
    <button type="button" className="snow-switch" onClick={toggle} aria-pressed={enabled} aria-label="Seasonal snow" title={enabled ? "Turn off snow" : "Let it snow"}>
      <Snowflake size={17} />
    </button>
    {home && enabled && createPortal(<Scene holiday={holiday} quiet={quiet} visible={visible} sky={document.getElementById("winter-sky")} />, home)}
  </>;
}
