import { Check } from "lucide-react";
import Reveal, { useInView } from "../components/Reveal";
import { tints } from "../components/tints";
import phpLogo from "../assets/php.png";
import reactLogo from "../assets/react.svg";
import nodeLogo from "../assets/node.png";
import laravelLogo from "../assets/laravel.png";
import mysqlLogo from "../assets/mysql.png";
import htmlLogo from "../assets/html.jpg";
import cssLogo from "../assets/css.jpg";
import javascriptLogo from "../assets/javascript.png";

const skillGroups = [
  {
    title: "Programming Languages",
    items: [
      { name: "PHP", image: phpLogo },
      { name: "JavaScript", image: javascriptLogo },
      { name: "React", image: reactLogo },
      { name: "Node.js", image: nodeLogo },
      { name: "HTML", image: htmlLogo },
      { name: "CSS", image: cssLogo },
    ],
  },
  {
    title: "Frameworks",
    items: [
      { name: "Laravel", image: laravelLogo },
      { name: "CodeIgniter", image: null },
    ],
  },
  {
    title: "Database Management",
    items: [
      { name: "MySQL", image: mysqlLogo },
      { name: "MSSQL", image: null },
      { name: "PostgreSQL", image: null },
      { name: "Prisma", image: null },
    ],
  },
  {
    title: "Web Development",
    items: [
      { name: "AJAX", image: null },
      { name: "JSON", image: null },
    ],
  },
  {
    title: "Front-End Skills",
    items: [
      { name: "jQuery", image: null },
      { name: "Bootstrap", image: null },
    ],
  },
  {
    title: "Task Management",
    items: [
      { name: "Agile Methodology", image: null },
      { name: "Jira", image: null },
      { name: "ClickUp", image: null },
    ],
  },
  {
    title: "Others",
    items: [
      { name: "Git", image: null },
      { name: "Azure", image: null },
      { name: "Docker", image: null },
      { name: "Cron Jobs", image: null },
      { name: "WinSCP", image: null },
    ],
  },
];

const softSkills = [
  "Problem-solving and debugging",
  "Collaboration and teamwork",
  "Adaptability to new technologies",
  "Time management for meeting deadlines",
];

const progress = [
  { label: "Frontend", value: 80 },
  { label: "Backend", value: 100 },
  { label: "Database", value: 100 },
];

// Circular gauge that fills when scrolled into view
function Ring({ label, value, delay, tint }) {
  const [ref, inView] = useInView(0.3);
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div ref={ref} className="flex flex-col items-center gap-3">
      <div className={`relative w-36 h-36 rounded-full flex items-center justify-center shadow-md ${tint}`}>
        <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
          <defs>
            <linearGradient id={`ring-${label}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--accent)" }} />
              <stop offset="100%" style={{ stopColor: "var(--accent-2)" }} />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="9" />
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={`url(#ring-${label})`}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={inView ? c * (1 - value / 100) : c}
            style={{ transition: `stroke-dashoffset 1.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms` }}
          />
        </svg>
        <span className="relative text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          {value}%
        </span>
      </div>
      <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{label}</p>
    </div>
  );
}

export default function SkillsPage() {
  let n = 0; // running index so pill colours keep rotating across groups
  return (
    <div className="px-5 sm:px-10 lg:px-16 xl:px-24 py-16 md:py-24">
      <Reveal className="mb-10">
        <h1 className="section-title text-3xl font-bold gradient-text mb-2">My Skills</h1>
        <p style={{ color: "var(--text-secondary)" }}>Technologies I work with</p>
      </Reveal>

      {/* Proficiency rings */}
      <div className="flex flex-wrap justify-center gap-10 sm:gap-16 mb-14">
        {progress.map(({ label, value }, i) => (
          <Ring key={label} label={label} value={value} delay={i * 200} tint={tints[[0, 1, 2][i % 3]]} />
        ))}
      </div>

      {/* Skill groups as flowing pills, in two columns */}
      <div className="md:columns-2 gap-x-14 mb-12">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 60} className="break-inside-avoid mb-8">
            <h2 className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--accent-text)" }}>
              {group.title}
              <span className="flex-1 h-px" style={{ backgroundColor: "var(--border-subtle)" }} />
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map((item) => {
                const t = tints[n++ % tints.length];
                return (
                  <span
                    key={item.name}
                    className={`flex items-center gap-2 rounded-full pl-2 pr-4 py-1.5 text-sm font-medium shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:rotate-1 ${t}`}
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.image ? (
                      <img src={item.image} alt="" className="w-6 h-6 rounded-full bg-white object-contain p-0.5" />
                    ) : (
                      <span className="w-6 h-6 rounded-full bg-white/80 flex items-center justify-center text-[10px] font-bold" style={{ color: "var(--accent-text)" }}>
                        {item.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    {item.name}
                  </span>
                );
              })}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Soft skills: one soft banner */}
      <Reveal from="zoom" className="rounded-[2rem] scope-burgundy px-6 sm:px-10 py-8">
        <h2 className="text-lg font-semibold mb-5" style={{ color: "var(--text-primary)" }}>Soft Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
          {softSkills.map((skill) => (
            <p key={skill} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-primary)" }}>
              <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full accent-gradient flex items-center justify-center">
                <Check size={12} />
              </span>
              {skill}
            </p>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
