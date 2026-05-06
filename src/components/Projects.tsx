import { useState } from "react";
import { ExternalLink, Code2 } from "lucide-react";
import { projects } from "../data/portfolio";

const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-accent text-sm">03</span>
          <span className="w-12 h-px bg-accent" />
          <span className="font-mono text-muted text-sm uppercase tracking-wider">Projects</span>
        </div>

        <div className="mb-8">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-paper leading-tight tracking-tight">
            Things I've <span className="text-accent">built</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-12">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActive(tag)}
              className={`px-3 py-1 rounded font-mono text-xs transition-all duration-200 ${
                active === tag
                  ? "bg-accent text-white"
                  : "border border-white/10 text-muted hover:border-accent/50 hover:text-paper"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const [imgError, setImgError] = useState(false);
  const hasImage = project.image && !imgError;

  return (
    <div className="group relative border border-white/5 rounded-lg overflow-hidden hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5 flex flex-col">
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden flex-shrink-0 bg-[#13131a]">
        {hasImage ? (
          <img
            src={project.image!}
            alt={project.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          // Styled placeholder for projects without screenshots
          <div className="w-full h-full flex flex-col items-center justify-center gap-4 relative overflow-hidden">
            {/* dot grid background */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: "radial-gradient(circle, #f5f3ee 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            {/* icon */}
            <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Code2 size={26} className="text-accent" />
            </div>
            <div className="text-center px-4">
              <div className="font-mono text-xs text-accent/60 tracking-widest uppercase mb-1">Practice Project</div>
              <div className="font-mono text-xs text-white/20">Built with Claude Code</div>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14] via-transparent to-transparent opacity-70" />

        {/* Visit link — only shown if URL exists */}
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 p-2 bg-[#0a0a0f]/80 backdrop-blur-sm rounded text-paper hover:text-accent"
            aria-label={`Visit ${project.title}`}
          >
            <ExternalLink size={14} />
          </a>
        )}
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1 bg-[#0d0d14]">
        <h3 className="font-display text-base font-bold text-paper group-hover:text-accent transition-colors mb-2">
          {project.title}
        </h3>
        <p className="font-body text-sm text-muted leading-relaxed mb-4 flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {project.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-xs px-2 py-0.5 bg-accent/10 text-accent/80 rounded"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
