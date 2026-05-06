import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-16">
          <span className="font-mono text-accent text-sm">02</span>
          <span className="w-12 h-px bg-accent" />
          <span className="font-mono text-muted text-sm uppercase tracking-wider">Experience</span>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-[200px] top-0 bottom-0 w-px bg-white/10" />

          <div className="space-y-12">
            {experience.map((job, i) => (
              <div key={i} className="relative flex flex-col md:flex-row gap-6 md:gap-0">
                {/* Date — left side */}
                <div className="md:w-[200px] md:pr-8 md:text-right flex-shrink-0">
                  <span className="font-mono text-xs text-muted">{job.period}</span>
                </div>

                {/* Dot */}
                <div className="hidden md:block absolute left-[196px] top-1 w-2 h-2 rounded-full bg-accent ring-4 ring-[#0d0d14]" />

                {/* Content */}
                <div className="md:pl-10 flex-1">
                  <div className="p-6 border border-white/5 rounded-lg hover:border-accent/20 transition-all duration-300 group">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-paper group-hover:text-accent transition-colors">
                          {job.title}
                        </h3>
                        <span className="font-body text-sm text-muted">{job.company}</span>
                      </div>
                    </div>
                    <ul className="space-y-1 mb-4">
                      {...(job.points ?? []).map((pt, j) => (
                        <li key={j} className="flex items-start gap-2 font-body text-sm text-muted">
                          <span className="text-accent mt-1 text-xs">▸</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {...(job.stack ?? []).map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 font-mono text-xs text-accent/70 bg-accent/5 rounded"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
