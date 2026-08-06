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
  return (
    <div className="px-5 sm:px-8 md:px-10 py-8 md:py-10">
      <h1 className="text-3xl font-bold gradient-text mb-8">Work Experience</h1>

      <div className="relative pl-6">
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px"
          style={{ backgroundColor: "var(--border-subtle)" }}
        />

        <div className="flex flex-col gap-8">
          {experience.map((job) => (
            <div key={job.role} className="relative">
              <span className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full accent-gradient ring-4 ring-[var(--bg-page)]" />
              <div className="card px-5 py-4">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                  <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>
                    {job.role}
                  </h3>
                  <span
                    className="text-xs text-purple-300 px-2 py-1 rounded-md"
                    style={{ backgroundColor: "var(--bg-card-hover)" }}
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
