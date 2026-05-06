import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = ["About", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="font-display text-xl font-semibold text-paper">
          MHL<span className="text-accent">.</span>
        </a>
        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="font-body text-sm text-muted hover:text-paper transition-colors duration-200 tracking-wide uppercase"
              >
                {l}
              </a>
            </li>
          ))}
          <li>
            <a
              href="mailto:hassan_latif24@yahoo.com"
              className="px-4 py-2 border border-accent text-accent text-sm font-body hover:bg-accent hover:text-white transition-all duration-200 rounded"
            >
              Hire Me
            </a>
          </li>
        </ul>
        {/* Mobile */}
        <button className="md:hidden text-paper" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#0a0a0f]/95 backdrop-blur-md border-t border-white/5 px-6 py-6">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="font-body text-base text-paper tracking-wide"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
