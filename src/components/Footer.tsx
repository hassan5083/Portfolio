import { personal } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-lg text-paper/60">
          MHL<span className="text-accent">.</span>
        </span>
        <span className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {personal.name} · Built with React & Tailwind
        </span>
        <a
          href={`mailto:${personal.email}`}
          className="font-mono text-xs text-accent hover:underline"
        >
          {personal.email}
        </a>
      </div>
    </footer>
  );
}
