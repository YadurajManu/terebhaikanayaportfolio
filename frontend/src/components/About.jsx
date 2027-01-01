import { PROFILE, RESEARCH, STATS } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

const milestones = [
  { value: String(Number(STATS[2].value)) + "×", title: "Hackathon winner", detail: "Built a voice assistant and a maternal health monitoring app.", href: "#projects" },
  { value: "IEEE", title: "Research co-author", detail: "Helped train a YOLOv8 model to detect microplastics in water.", href: RESEARCH.url },
  { value: STATS[0].value, title: "Users in production", detail: "Across the software I’ve shipped.", href: "#projects" },
  { value: "GBU", title: "University ERP developer", detail: "Worked with staff to replace paper forms with digital records during a six-month internship.", href: "#experience" },
  { value: String(Number(STATS[3].value)), title: "Self-hosted servers", detail: "I run Linux containers on ARM and x86 machines with Fleet OS.", href: "#now-building" },
];

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-28 md:py-36"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <Reveal>
          <SectionHeader
            index="05"
            title="about"
            subtitle="// achievements & recognition"
          />
        </Reveal>

        <div className="grid md:grid-cols-12 gap-10 mt-14">
          <Reveal delay={80} className="md:col-span-5">
            <p className="font-display text-3xl md:text-4xl leading-[1.15] text-white tracking-tight">
              From coursework to production.{" "}
              <span className="text-zinc-500">
                I learn by building and operating software.
              </span>
            </p>
            <p className="mt-6 text-zinc-400 leading-relaxed">
              {PROFILE.education}. I’m looking for software engineering
              internships and junior roles in full-stack development and infrastructure.{" "}
              <a href="/about" className="underline hover:text-white">Education, internship and research</a>
            </p>
          </Reveal>

          <ul className="md:col-span-7 space-y-3">
            {milestones.map(({ value, title, detail, href }, i) => (
              <Reveal as="li" key={title} delay={i * 60} data-testid={`about-point-${i}`}>
                <a href={href} className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.015] p-4 transition-colors hover:border-white/20">
                  <span className="w-20 shrink-0 font-display text-2xl tracking-tight text-[var(--accent)]">
                    {/^[0-9]/.test(value) ? <CountUp value={value} /> : value}
                  </span>
                  <span>
                    <span className="block text-white font-medium">{title} ↗</span>
                    <span className="block text-sm text-zinc-400 mt-1">{detail}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
