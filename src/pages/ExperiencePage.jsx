import Reveal, { useInView } from "../components/Reveal";
import { tints } from "../components/tints";
const experience = [
  {
    role: "Senior Web Developer",
    company: "Corrohealth Infotech",
    period: "2025 – Present",
    points: [
      "Managed full-stack development including front-end, back-end, database, and server operations.",
      "Worked with MCC (Medical Coding Codes) modules for accurate data processing.",
      "Developed and supported LMS features to ensure smooth learning workflows.",
    ],
  },
  {
    role: "Senior Web Developer",
    company: "BrightUI Technologies",
    period: "2022 – 2025",
    points: [
      "Developed and maintained server-side applications, optimized MySQL databases, and ensured efficient version control with Git.",
      "Built scalable architectures and integrated third-party APIs and payment gateways for reliable system performance.",
    ],
  },
  {
    role: "Web and App Developer",
    company: "Taigha Private Ltd",
    period: "2021 – 2022",
    points: [
      "Worked with CodeIgniter, Laravel, Ionic, and front-end technologies (HTML, CSS, jQuery, IndexedDB).",
      "Collaborated with front-end teams for smooth integration and consistent UI/UX.",
    ],
  },
];

export default function ExperiencePage() {
  const [lineRef, lineIn] = useInView(0.1);
  return (
    <div className="px-5 sm:px-10 lg:px-16 xl:px-24 py-16 md:py-24">
      <Reveal className="mb-8">
        <h1 className="section-title text-3xl font-bold gradient-text">Work Experience</h1>
      </Reveal>

      <div ref={lineRef} className="relative pl-6">
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px origin-top"
          style={{
            background: "linear-gradient(to bottom, var(--accent), var(--border-subtle))",
            transform: lineIn ? "scaleY(1)" : "scaleY(0)",
            transition: "transform 1.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        <div className="flex flex-col gap-8">
          {experience.map((job, i) => (
            <Reveal key={job.role} from="left" delay={i * 180} className="relative">
              <span className="dot-pulse absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full accent-gradient ring-4 ring-[var(--cream)]" />
              <div className="card px-6 py-5">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                  <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>
                    {job.role}
                  </h3>
                  <span
                    className="text-xs text-accent-soft px-3 py-1 rounded-full tint-pink"
                  >
                    {job.period}
                  </span>
                </div>
                <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>
                  {job.company}
                </p>
                <ul
                  className="list-disc list-inside text-sm space-y-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
