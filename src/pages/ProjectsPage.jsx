import { useState } from "react";
import { ExternalLink } from "lucide-react";
import mcc from "../assets/mcc.jpg";
import lms from "../assets/lms.jpg";
import hos from "../assets/hos.webp";

const filters = ["All", "Web Apps", "Mobile Apps", "Others"];

const projects = [
  {
    title: "MCC (Medical Coding Codes)",
    category: "Web Apps",
    desc: "A platform for medical coders to quickly search and access disease-specific codes using XML data, with a centralized, user-friendly interface to streamline the coding workflow.",
    tags: ["Codeigniter", "MSSQL", "HTML" ,"CSS","Jquery"],
    image: mcc,
  },
  {
    title: "LMS (Learning Management System)",
    category: "Web Apps",
    desc: "An LMS platform supporting structured training, assessment, and seamless learner evaluation workflows.",
    tags: ["NodeJs", "ReactJS", "PostgreSQL", "TailwindCSS","Docker"],
    image: lms,
  },
  {
    title: "Railroad Software (trackHOS)",
    category: "Others",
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
    <div className="px-5 sm:px-8 md:px-10 py-8 md:py-10">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold gradient-text">My Projects</h1>
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`text-xs font-medium px-4 py-2 rounded-lg transition-colors border ${
                active === f ? "accent-gradient text-white border-transparent" : ""
              }`}
              style={
                active === f
                  ? {}
                  : { color: "var(--text-secondary)", borderColor: "var(--border-subtle)" }
              }
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {visible.map((p) => (
          <div key={p.title} className="card overflow-hidden group">
            <div className="relative">
              <img src={p.image} alt={p.title} className="w-full h-40 object-cover" />
              <a
                href="#"
                className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/50 backdrop-blur flex items-center justify-center text-white hover:bg-purple-600 transition-colors"
              >
                <ExternalLink size={14} />
              </a>
            </div>
            <div className="p-4">
              <h3 className="font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
                {p.title}
              </h3>
              <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2 py-1 rounded-md text-purple-300 border"
                    style={{
                      backgroundColor: "var(--bg-card-hover)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
