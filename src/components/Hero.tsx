import { ArrowDown, GitBranch, Link, Mail } from "lucide-react";
import { personal } from "../data/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#f5f3ee 1px, transparent 1px), linear-gradient(90deg, #f5f3ee 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full pt-24">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 text-accent text-xs font-mono mb-8"
          style={{ animation: "fadeUp 0.6s ease forwards", opacity: 0 }}
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Available for new projects
        </div>

        {/* Name */}
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold text-paper leading-[1.02] mb-6 tracking-tight"
          style={{ animation: "fadeUp 0.6s 100ms ease forwards", opacity: 0 }}
        >
          {personal.name.split(" ").slice(0, 2).join(" ")}
          <br />
          <span className="text-accent">{personal.name.split(" ").slice(2).join(" ")}</span>
        </h1>

        {/* Title row */}
        <div
          className="flex flex-wrap items-center gap-4 mb-6"
          style={{ animation: "fadeUp 0.6s 200ms ease forwards", opacity: 0 }}
        >
          <span className="font-mono text-accent text-lg">/ {personal.title}</span>
          <span className="text-muted font-mono text-sm">· 6+ years experience</span>
          <span className="text-muted font-mono text-sm">· {personal.location}</span>
        </div>

        {/* Tagline */}
        <p
          className="font-body text-lg md:text-xl text-muted max-w-2xl leading-relaxed mb-12"
          style={{ animation: "fadeUp 0.6s 300ms ease forwards", opacity: 0 }}
        >
          I build{" "}
          <span className="text-paper">fast, clean, and delightful</span> web experiences —
          from pixel-perfect UI components to scalable frontend architectures.
        </p>

        {/* CTA + Social */}
        <div
          className="flex flex-wrap items-center gap-4"
          style={{ animation: "fadeUp 0.6s 400ms ease forwards", opacity: 0 }}
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-accent text-white font-body font-medium hover:bg-accent/90 transition-all duration-200 rounded"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-white/20 text-paper font-body hover:border-paper/60 transition-all duration-200 rounded"
          >
            Get In Touch
          </a>
          <div className="flex items-center gap-3 ml-2">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-muted hover:text-paper transition-colors"
            >
              <GitBranch size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-muted hover:text-paper transition-colors"
            >
              <Link size={18} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2 text-muted hover:text-paper transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-6 mt-24 max-w-md"
          style={{ animation: "fadeUp 0.6s 500ms ease forwards", opacity: 0 }}
        >
          {[
            { num: "6+", label: "Years Experience" },
            { num: "12+", label: "Projects Shipped" },
            { num: "5", label: "Companies" },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl font-semibold text-accent">{s.num}</div>
              <div className="font-body text-xs text-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted hover:text-paper transition-colors"
        style={{ animation: "fadeIn 1s 1s ease forwards", opacity: 0 }}
      >
        <span className="font-mono text-xs">scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </a>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
