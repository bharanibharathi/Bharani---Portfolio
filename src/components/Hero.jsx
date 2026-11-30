import { Mail, Phone, Link2, TrendingUp, Layers, Cpu, ThumbsUp } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useNavigate } from "react-router-dom";
import profile from "../assets/profile.jpeg";
// Note: lucide-react 1.0 removed all trademarked brand icons (LinkedIn,
// GitHub, etc), so Link2 stands in for LinkedIn. Add a GitHub/portfolio
// link here too if you have one — it wasn't on the resume, so it's
// omitted for now.
const socials = [
  { icon: Mail, href: "mailto:bharanibharath3004i@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+918056835349", label: "Phone" },
  {
    icon: Link2,
    href: "https://www.linkedin.com/in/bharani-bharathi-503213274/",
    label: "LinkedIn",
  },
];

const stats = [
  { icon: TrendingUp, value: "5+", label: "Years Experience" },
  { icon: Layers, value: "3", label: "Companies" },
  { icon: Cpu, value: "10+", label: "Technologies" },
  { icon: ThumbsUp, value: "10+", label: "Key Projects" },
];

export default function Hero() {
   const navigate = useNavigate();
  return (
    <div className="px-5 sm:px-8 md:px-10 py-8 md:py-10 max-w-6xl">
      {/* Top bar (theme toggle hidden here on mobile — it's in the mobile top bar instead) */}
      <div className="hidden md:flex justify-end items-center gap-4 mb-10">
        <ThemeToggle />
        <button onClick={() => navigate("/contact")} className="accent-gradient text-white text-sm font-medium px-5 py-2 rounded-lg hover:opacity-90 transition-opacity">
          Let's Talk
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* Text column */}
        <div>
          <p className="mb-2" style={{ color: "var(--text-secondary)" }}>Hello, I'm</p>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            Bharani Bharathi V
          </h1>
          <p className="text-xl sm:text-2xl font-semibold gradient-text mb-5">
            Senior Web Developer
          </p>
          <p
            className="leading-relaxed max-w-md mb-8"
            style={{ color: "var(--text-secondary)" }}
          >
            Web developer with 5+ years of experience building and
            maintaining websites and web applications. Skilled in front-end
            and back-end development, problem-solving, and delivering
            user-friendly, scalable solutions that support business growth.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <button className="accent-gradient text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity">
              Hire Me
            </button>
            <button onClick={() => navigate("/projects")}
              className="border text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
              style={{ borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
            >
              View Projects
            </button>
          </div>

          <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>
            Connect with me
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="w-9 h-9 rounded-full flex items-center justify-center border hover:border-purple-500 hover:text-purple-400 transition-colors"
                style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Image column */}
        <div className="flex justify-center">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-2xl blur-3xl opacity-40"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
            />
            <img
              src="{profile}"
              alt="Bharani Bharathi V"
              className="relative w-56 h-64 sm:w-72 sm:h-80 object-cover rounded-2xl border"
              style={{ borderColor: "var(--border-subtle)" }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 md:mt-14">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="card px-4 sm:px-5 py-4">
            <Icon size={18} className="text-purple-400 mb-2" />
            <p className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
              {value}
            </p>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
