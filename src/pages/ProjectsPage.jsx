import { useState } from "react";
import { ExternalLink } from "lucide-react";
import Reveal from "../components/Reveal";
import { tints } from "../components/tints";
import mcc from "../assets/mcc.jpg";
import lms from "../assets/lms.jpg";
import hos from "../assets/hos.webp";

const filters = [];

const projects = [
  {
    title: "MCC (Medical Coding Codes)",
    desc: "A platform for medical coders to quickly search and access disease-specific codes using XML data, with a centralized, user-friendly interface to streamline the coding workflow.",
    tags: ["Codeigniter", "MSSQL", "HTML" ,"CSS","Jquery"],
    image: mcc,
  },
  {
    title: "LMS (Learning Management System)",
    desc: "An LMS platform supporting structured training, assessment, and seamless learner evaluation workflows.",
    tags: ["NodeJs", "ReactJS", "PostgreSQL", "TailwindCSS","Docker"],
    image: lms,
  },
  {
    title: "Railroad Software (trackHOS)",
    desc: "An FRA 49 CFR Part 228-compliant time-tracking system that streamlined data collection and improved reporting accuracy and compliance.",
    tags: ["Laravel", "Mysql", "HTML" ,"CSS","Jquery"],
    image: hos,
  },
];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="px-5 sm:px-10 lg:px-16 xl:px-24 py-16 md:py-24">
      <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
        <Reveal>
          <h1 className="section-title text-3xl font-bold gradient-text">My Projects</h1>
        </Reveal>
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`text-xs font-medium px-4 py-2 rounded-full transition-all border ${
                active === f ? "accent-gradient text-white border-transparent shadow-md" : "bg-white hover-border-accent"
              }`}
              style={active === f ? {} : { color: "var(--text-secondary)", borderColor: "var(--border-subtle)" }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Alternating showcase rows instead of a uniform card grid */}
      <div className="flex flex-col gap-16 md:gap-24">
        {visible.map((p, i) => (
          <Reveal
            key={p.title}
            from={i % 2 ? "right" : "left"}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center group"
          >
            <div className={`relative ${i % 2 ? "md:order-2" : ""}`}>
              <div className={`absolute -inset-3 rounded-[2.2rem] ${i % 2 ? "-rotate-3" : "rotate-3"} bg-burgundy transition-transform duration-500 group-hover:rotate-0`} />
              <img
                src={p.image}
                alt={p.title}
                className="relative w-full h-56 sm:h-72 object-cover rounded-[2rem] shadow-xl border-4 border-white transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute -top-8 -left-2 text-7xl font-black select-none" style={{ color: "var(--accent)", opacity: 0.18 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>{p.title}</h3>
              <p className="leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tags.map((t) => (
                  <span key={t} className="text-[11px] px-3 py-1 rounded-full bg-white border" style={{ color: "var(--accent-text)", borderColor: "var(--border-subtle)" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
