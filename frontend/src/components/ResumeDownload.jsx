import { useEffect, useRef, useState } from "react";
import "./ResumeDownload.css";

export default function ResumeDownload() {
  const [started, setStarted] = useState(false);
  const reset = useRef();

  useEffect(() => () => clearTimeout(reset.current), []);

  function acknowledge(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // The browser handles the download immediately. Only the feedback is timed.
    setStarted(true);
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setStarted(false), 2000);
  }

  return (
    <>
      <a
        data-testid="hero-cta-resume"
        href="/Resume_Web.pdf"
        download="Yaduraj_Singh_Resume.pdf"
        aria-label="Download resume (PDF)"
        data-started={started}
        onClick={acknowledge}
        className="resume-download relative inline-flex h-11 items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full border px-2 font-mono text-xs sm:gap-2 sm:px-4 sm:text-sm"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path className="resume-arrow" d="M12 3v11m-5-5 5 5 5-5" />
          <path className="resume-tray" d="M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3" />
          <path className="resume-check" pathLength="1" d="m4 12 5 5L20 6" />
        </svg>
        <span className="grid justify-items-center" aria-hidden="true">
          <span className="col-start-1 row-start-1">download resume</span>
          <span className="col-start-1 row-start-1">download started</span>
        </span>
      </a>
      <span className="sr-only" role="status">{started ? "Resume download started." : ""}</span>
    </>
  );
}
