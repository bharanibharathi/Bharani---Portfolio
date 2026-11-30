import { useState, useEffect, useRef } from "react";
import {
  Home,
  User,
  FolderKanban,
  Sparkles,
  Briefcase,
  Mail,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const progressRef = useRef(null);

  // Scroll-spy + scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      const atBottom = max > 0 && window.scrollY >= max - 4;
      if (atBottom) return setActive(navItems[navItems.length - 1].id);
      const line = 64 + window.innerHeight * 0.25; // just below the header
      let current = navItems[0].id;
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const go = (id) => {
    scrollToSection(id);
    setOpen(false);
  };

  const linkClass = (id) => `nav-line ${active === id ? "is-active" : ""}`;

  return (
    <header
      className="site-header fixed top-0 left-0 right-0 z-40"
    >
      <div className="w-full h-16 px-4 sm:px-6 lg:px-10 flex items-center justify-end lg:justify-center gap-4">
        {/* Desktop nav links (line-hover) */}
        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => go(id)} className={linkClass(id)}>
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center border"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet dropdown */}
      {open && (
        <div
          className="lg:hidden px-4 sm:px-6 pb-4 pt-2"
          style={{ borderTop: "1px solid var(--border-subtle)" }}
        >
          <nav className="flex flex-col items-start gap-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => go(id)}
                className={`${linkClass(id)} py-2.5`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </nav>
        </div>
      )}

      {/* Scroll progress line */}
      <div
        ref={progressRef}
        className="absolute left-0 bottom-0 h-[2px] w-full origin-left accent-gradient"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
