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

export default function SkillsPage() {
  return (
    <div className="px-5 sm:px-8 md:px-10 py-8 md:py-10">
      <h1 className="text-3xl font-bold gradient-text mb-1">My Skills</h1>
      <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
        Technologies I work with
      </p>

      <div className="flex flex-col gap-8 mb-10">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
              {group.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
             {group.items.map((item) => (
  <div
    key={item.name}
    className="card flex flex-col items-center justify-center gap-2 px-3 py-4 transition-colors"
  >
    <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-white p-2">
  {item.image ? (
    <img
      src={item.image}
      alt={item.name}
      className="w-full h-full object-contain"
    />
  ) : (
    <div className="w-9 h-9 rounded-lg accent-gradient flex items-center justify-center text-white text-xs font-bold">
      {item.name.slice(0, 2).toUpperCase()}
    </div>
  )}
</div>

    <span
      className="text-xs text-center"
      style={{ color: "var(--text-primary)" }}
    >
      {item.name}
    </span>
  </div>
))}
            </div>
          </div>
        ))}

        <div>
          <h2 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
            Soft Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-3 py-2 rounded-lg text-purple-300 border"
                style={{
                  backgroundColor: "var(--bg-card-hover)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {progress.map(({ label, value }) => (
          <div key={label}>
            <div className="flex justify-between text-sm mb-2">
              <span style={{ color: "var(--text-primary)" }}>{label}</span>
              <span className="text-purple-400 font-medium">{value}%</span>
            </div>
            <div className="progress-track h-2 w-full">
              <div className="progress-fill h-2" style={{ width: `${value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
