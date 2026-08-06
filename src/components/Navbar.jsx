import { useState } from "react";
import { NavLink } from "react-router-dom";
import profile from "../assets/profile.jpeg";
import {
  Home,
  User,
  FolderKanban,
  Sparkles,
  Briefcase,
  Mail,
  Download,
  Menu,
  X,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import cvFile from "../assets/bharani_cv.pdf";

const navItems = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/about", label: "About", icon: User },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/skills", label: "Skills", icon: Sparkles },
  { to: "/experience", label: "Experience", icon: Briefcase },
  { to: "/contact", label: "Contact", icon: Mail },
];

function SidebarContent({ onNavigate }) {
  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = cvFile;
    link.download = "Bharani_Bharathi_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <>
      <div>
        {/* Profile */}
        <div className="flex flex-col items-center text-center mb-8">
          <img
            src={profile}
            alt="Bharani Bharathi V"
            className="w-16 h-16 rounded-full object-cover ring-2 ring-purple-500/40 mb-3"
          />
          <h2 className="font-semibold text-base" style={{ color: "var(--text-primary)" }}>
            Bharani Bharathi V
          </h2>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Senior Web Developer
          </p>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "link-active" : "nav-link-inactive"
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button onClick={downloadCV} className="mt-6 w-full flex items-center justify-center gap-2 accent-gradient text-white text-sm font-medium py-2.5 rounded-lg hover:opacity-90 transition-opacity">
          <Download size={16} />
          Download CV
        </button>
      </div>

      <p className="text-[11px] text-center leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        © 2026 Bharani Bharathi V
        <br />
        All rights reserved
      </p>
    </>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div
        className="md:hidden fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-4 z-40"
        style={{ backgroundColor: "var(--bg-sidebar)", borderBottom: "1px solid var(--border-subtle)" }}
      >
        <div className="flex items-center gap-2">
          <img
            src={profile}
            alt="Bharani Bharathi V"
            className="w-8 h-8 rounded-full object-cover ring-1 ring-purple-500/40"
          />
          <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            Bharani Bharathi V
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="w-9 h-9 rounded-full flex items-center justify-center border"
            style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* Mobile drawer + backdrop */}
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-50"
          onClick={() => setOpen(false)}
        >
          <aside
            className="absolute left-0 top-0 h-full w-72 max-w-[85vw] flex flex-col justify-between px-5 py-6 overflow-y-auto"
            style={{ backgroundColor: "var(--bg-sidebar)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center border"
              style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
            >
              <X size={16} />
            </button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      {/* Desktop fixed sidebar */}
      <aside
        className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col justify-between px-5 py-6 z-40"
        style={{ backgroundColor: "var(--bg-sidebar)", borderRight: "1px solid var(--border-subtle)" }}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
