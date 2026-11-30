import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Link2, TrendingUp, Layers, Cpu, ThumbsUp } from "lucide-react";
import profile from "../assets/profile.png";
import Reveal, { useInView } from "./Reveal";
import { tints } from "./tints";
import { useMouseTilt } from "./Effects";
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

// Counts up from 0 to the number in `value` ("10+" -> 0..10 then "+")
function CountUp({ value }) {
  const [ref, inView] = useInView(0.4);
  const target = parseInt(value, 10);
  const suffix = value.replace(/[0-9]/g, "");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return setN(target);
    const duration = 1400;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function Chip({ children, className = "", delay = "0s", duration = "5s" }) {
  return (
    <span
      className={`float-slow absolute flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-lg ${className}`}
      style={{ color: "var(--text-primary)", animationDelay: delay, animationDuration: duration }}
    >
      <span className="w-2 h-2 rounded-full accent-gradient" />
      {children}
    </span>
  );
}

export default function Hero() {
  const stageRef = useRef(null);
  useMouseTilt(stageRef); // photo tilts left/right/up/down following the mouse
  const goTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="relative overflow-hidden px-5 sm:px-10 lg:px-16 xl:px-24 py-14 md:py-24">
      {/* drifting pastel glows */}
      <span className="blob w-72 h-72 -top-10 -left-16" />
      <span className="blob w-80 h-80 bottom-10 right-0" style={{ animationDelay: "-6s" }} />

      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text column */}
        <div>
          <h1
            className="hero-in text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 leading-tight"
            style={{ color: "var(--text-primary)", "--d": "250ms" }}
          >
            Bharani Bharathi V
          </h1>
          <p className="hero-in text-xl sm:text-2xl font-semibold gradient-text mb-5" style={{ "--d": "400ms" }}>
            Senior Developer
          </p>
          <p
            className="hero-in leading-relaxed max-w-md mb-8"
            style={{ color: "var(--text-secondary)", "--d": "550ms" }}
          >
            Web developer with 5+ years of experience building and
            maintaining websites and web applications. Skilled in front-end
            and back-end development, problem-solving, and delivering
            user-friendly, scalable solutions that support business growth.
          </p>

          <div className="hero-in flex flex-wrap items-center gap-4 mb-8" style={{ "--d": "700ms" }}>
            <button
              onClick={() => goTo("contact")}
              className="accent-gradient text-white text-sm font-semibold px-7 py-3 rounded-full shadow-lg hover:opacity-90 hover:-translate-y-0.5 transition-all"
            >
              Hire Me
            </button>
            <button
              onClick={() => goTo("projects")}
              className="border-2 text-sm font-semibold px-7 py-3 rounded-full transition-all hover:bg-white hover:-translate-y-0.5"
              style={{ borderColor: "var(--burgundy)", color: "var(--text-primary)" }}
            >
              View Projects
            </button>
          </div>

          <div className="hero-in" style={{ "--d": "850ms" }}>
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>Connect with me</p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className={`w-10 h-10 rounded-full flex items-center justify-center hover:-translate-y-1 hover:shadow-md transition-all scope-burgundy`}
                  style={{ color: "var(--accent-text)" }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Image column: arch photo in a 3D stage that follows the mouse */}
        <div className="hero-in flex justify-center" style={{ "--d": "400ms", perspective: "1100px" }}>
          <div ref={stageRef} className="relative p-6" style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
            {/* back layers (pushed away from the viewer) */}
            <div className="absolute inset-0" style={{ transform: "translateZ(-40px)", transformStyle: "preserve-3d" }}>
              <div className="spin-slow absolute inset-0 rounded-full border-2 border-dashed" style={{ borderColor: "color-mix(in srgb, var(--burgundy) 35%, transparent)" }} />
            </div>
            <div className="absolute -bottom-2 -right-4 w-48 h-48 rounded-full bg-burgundy" style={{ transform: "translateZ(-70px)" }} />
            <div className="absolute -top-2 -left-4 w-32 h-32 rounded-full tint-lilac" style={{ transform: "translateZ(-30px)" }} />

            {/* photo (middle layer) + moving glare */}
            <div className="relative float-slow" style={{ transformStyle: "preserve-3d" }}>
              <div className="relative" style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
                <img
                  src={profile}
                  alt="Bharani Bharathi V"
                  className="relative w-56 h-72 sm:w-64 sm:h-80 object-cover rounded-t-[8rem] rounded-b-[2rem] border-4 border-white shadow-2xl"
                />
                <div
                  className="absolute inset-0 rounded-t-[8rem] rounded-b-[2rem] pointer-events-none"
                  style={{ background: "radial-gradient(circle at var(--gx, 50%) var(--gy, 30%), rgba(255,255,255,0.38), transparent 55%)" }}
                />
              </div>
            </div>

            {/* front layer: floating chips (closest to the viewer) */}
            <div className="absolute inset-0 pointer-events-none" style={{ transform: "translateZ(90px)", transformStyle: "preserve-3d" }}>
              <Chip className="-left-4 top-24" delay="0s">PHP</Chip>
              <Chip className="-right-6 top-40" delay="-2s" duration="6s">React</Chip>
              <Chip className="left-2 bottom-10" delay="-4s" duration="7s">5+ Years</Chip>
            </div>
          </div>
        </div>
      </div>

      {/* Stats: one soft strip instead of four boxes */}
      <Reveal className="relative mt-14 md:mt-16 rounded-[2rem] scope-burgundy shadow-xl px-2 py-3 grid grid-cols-2 sm:grid-cols-4 sm:divide-x divide-[var(--border-subtle)]">
        {stats.map(({ icon: Icon, value, label }, i) => (
          <div key={label} className="flex items-center gap-3 px-4 py-3">
            <span className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center ${tints[i]}`} style={{ color: "var(--accent-text)" }}>
              <Icon size={18} />
            </span>
            <div>
              <p className="text-xl font-bold leading-none" style={{ color: "var(--text-primary)" }}>
                <CountUp value={value} />
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>{label}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
