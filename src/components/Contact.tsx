import { Mail, Phone, MapPin, GitBranch, Link } from "lucide-react";
import { personal } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-16">
          <span className="font-mono text-accent text-sm">04</span>
          <span className="w-12 h-px bg-accent" />
          <span className="font-mono text-muted text-sm uppercase tracking-wider">Contact</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-paper leading-tight mb-6 tracking-tight">
              Let's build something{" "}
              <span className="text-accent">great</span>{" "}
              together
            </h2>
            <p className="font-body text-muted leading-relaxed mb-10">
              I'm currently open to new opportunities — whether it's a full-time role,
              freelance project, or a cool idea you want to explore. Don't hesitate to reach out.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-3 font-body text-muted hover:text-paper transition-colors group"
              >
                <Mail size={16} className="text-accent" />
                <span className="group-hover:underline">{personal.email}</span>
              </a>
              <div className="flex items-center gap-3 font-body text-muted">
                <Phone size={16} className="text-accent" />
                <span>{personal.phone}</span>
              </div>
              <div className="flex items-center gap-3 font-body text-muted">
                <MapPin size={16} className="text-accent" />
                <span>{personal.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-8">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded font-body text-sm text-muted hover:text-paper hover:border-paper/30 transition-all"
              >
                <GitBranch size={14} /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded font-body text-sm text-muted hover:text-paper hover:border-paper/30 transition-all"
              >
                <Link size={14} /> LinkedIn
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="border border-white/5 rounded-lg p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = `mailto:${personal.email}`;
              }}
              className="space-y-5"
            >
              <div>
                <label className="font-mono text-xs text-muted uppercase tracking-wider block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-[#0a0a0f] border border-white/10 rounded px-4 py-3 font-body text-sm text-paper placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-muted uppercase tracking-wider block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-[#0a0a0f] border border-white/10 rounded px-4 py-3 font-body text-sm text-paper placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-muted uppercase tracking-wider block mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-[#0a0a0f] border border-white/10 rounded px-4 py-3 font-body text-sm text-paper placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-accent text-white font-body font-medium rounded hover:bg-accent/90 transition-all duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
