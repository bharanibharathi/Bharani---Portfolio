import { User, Mail, Phone, MapPin, GraduationCap, Download } from "lucide-react";
import Reveal from "../components/Reveal";
import { tints } from "../components/tints";
import cvFile from "../assets/bharani_cv.pdf";

const infoCards = [
  { icon: User, label: "Name", value: "Bharani Bharathi V" },
  { icon: Mail, label: "Email", value: "bharanibharath3004i@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 80568 35349" },
  { icon: MapPin, label: "Location", value: "Bengaluru" },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Periyar University · CGPA: 8.4",
    period: "2019 – 2021",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Periyar University · CGPA: 7.4",
    period: "2016 – 2019",
  },
];

const downloadCV = () => {
  const link = document.createElement("a");
  link.href = cvFile;
  link.download = "Bharani_Bharathi_CV.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function AboutPage() {
  return (
    <div className="px-5 sm:px-10 lg:px-16 xl:px-24 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
        {/* Left: story + contact details (no boxes) */}
        <div>
          <Reveal className="mb-6">
            <h1 className="section-title text-3xl font-bold gradient-text">About Me</h1>
          </Reveal>

          <Reveal as="p" delay={100} className="leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
            Web developer with 5+ years of experience developing and maintaining
            websites and web applications. Skilled in front-end and back-end
            development, problem-solving, and delivering user-friendly, scalable
            solutions that support business growth.
          </Reveal>
          <Reveal as="p" delay={200} className="leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
            Comfortable across the stack with PHP, Laravel, CodeIgniter, React
            and Node.js, and experienced integrating third-party APIs, payment
            gateways, and building compliant, data-driven platforms.
          </Reveal>

          <Reveal delay={300} className="mb-8">
            <button
              onClick={downloadCV}
              className="inline-flex items-center gap-2 accent-gradient text-white text-sm font-medium px-7 py-3 rounded-full shadow-lg hover:opacity-90 hover:-translate-y-0.5 transition-all"
            >
              <Download size={16} />
              Download CV
            </button>
          </Reveal>

          <div className="flex flex-col">
            {infoCards.map(({ icon: Icon, label, value }, i) => (
              <Reveal
                key={label}
                from="left"
                delay={i * 100}
                className="flex items-center gap-4 py-3 border-b border-dashed"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <span className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center ${tints[i]}`} style={{ color: "var(--accent-text)" }}>
                  <Icon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}</p>
                  <p className="text-sm font-medium truncate" style={{ color: "var(--text-primary)" }}>{value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right: education as tilted pastel notes */}
        <div>
          <Reveal className="mb-6">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>Education</h2>
          </Reveal>
          <div className="flex flex-col gap-6">
            {education.map(({ degree, school, period }, i) => (
              <Reveal
                key={degree}
                from={i % 2 ? "left" : "right"}
                delay={i * 150}
                className={`relative overflow-hidden rounded-[2rem] p-6 shadow-md transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${
                  i % 2 ? "rotate-1" : "-rotate-1"
                } ${i % 2 ? "scope-burgundy" : "tint-lilac"}`}
              >
                <span
                  className="absolute -right-2 -top-4 text-7xl font-black select-none"
                  style={{ color: "var(--accent)", opacity: 0.14 }}
                >
                  {period.split("–")[1]?.trim()}
                </span>
                <GraduationCap size={22} className="text-accent mb-3" />
                <p className="font-semibold relative" style={{ color: "var(--text-primary)" }}>{degree}</p>
                <p className="text-sm relative" style={{ color: "var(--text-secondary)" }}>{school}</p>
                <p className="text-xs mt-2 relative font-medium text-accent-soft">{period}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
