import { skills } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-16">
          <span className="font-mono text-accent text-sm">01</span>
          <span className="w-12 h-px bg-accent" />
          <span className="font-mono text-muted text-sm uppercase tracking-wider">About</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Bio */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl text-paper font-bold leading-tight mb-6 tracking-tight">
              Building for the{" "}
              <span className="text-accent italic">web</span>{" "}
              since 2018
            </h2>
            <div className="space-y-4 font-body text-muted leading-relaxed">
              <p>
                I'm a Software Engineer based in Lahore, Pakistan, with over 6 years of
                experience building web applications that are fast, clean, and easy to use.
              </p>
              <p>
                I've worked across the full frontend stack — from crafting UI components in
                React and TypeScript to integrating GraphQL and REST APIs. I enjoy
                collaborating with teams, sharing knowledge through code reviews, and writing
                code that the next person will actually enjoy reading.
              </p>
              <p>
                Currently at <span className="text-paper font-medium">Kwanso</span> where I
                lead frontend development and architect reusable component libraries.
              </p>
            </div>

            {/* Education */}
            <div className="mt-10 pt-10 border-t border-white/10">
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted mb-4">Education</h3>
              <div>
                <div className="font-body font-medium text-paper">BSc Computer Science</div>
                <div className="font-body text-muted text-sm">COMSATS University, Lahore · 2014–2018</div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted mb-6">Technical Skills</h3>
            <div className="space-y-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <div className="font-mono text-accent text-xs mb-3">{category}</div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-sm font-body text-paper/80 border border-white/10 rounded hover:border-accent/50 hover:text-paper transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
