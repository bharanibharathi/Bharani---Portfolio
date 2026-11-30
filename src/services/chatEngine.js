// Local "chatbot brain": answers questions about Bharani's portfolio using
// the same facts shown on the site (no API / backend needed).
// To change an answer, edit the text in KB below.

const KB = {
  name: "Bharani Bharathi V",
  email: "bharanibharath3004i@gmail.com",
  phone: "+91 80568 35349",
  linkedin: "linkedin.com/in/bharani-bharathi-503213274",
  location: "Bengaluru, Karnataka",
  education: [
    { degree: "Master of Computer Applications (MCA)", school: "Periyar University", period: "2019 – 2021", cgpa: "8.4" },
    { degree: "Bachelor of Computer Applications (BCA)", school: "Periyar University", period: "2016 – 2019", cgpa: "7.4" },
  ],
  experience: [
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
        "Developed and maintained server-side applications, optimized MySQL databases, and used Git for version control.",
        "Built scalable architectures and integrated third-party APIs and payment gateways.",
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
  ],
  projects: [
    {
      key: "mcc",
      title: "MCC (Medical Coding Codes)",
      category: "Web App",
      desc: "A platform for medical coders to quickly search and access disease-specific codes using XML data, with a centralized, user-friendly interface to streamline the coding workflow.",
      tags: ["CodeIgniter", "MSSQL", "HTML", "CSS", "jQuery"],
    },
    {
      key: "lms",
      title: "LMS (Learning Management System)",
      category: "Web App",
      desc: "An LMS platform supporting structured training, assessment, and seamless learner evaluation workflows.",
      tags: ["Node.js", "React", "PostgreSQL", "Tailwind CSS", "Docker"],
    },
    {
      key: "hos",
      title: "Railroad Software (trackHOS)",
      category: "Other",
      desc: "An FRA 49 CFR Part 228-compliant time-tracking system that streamlined data collection and improved reporting accuracy and compliance.",
      tags: ["Laravel", "MySQL", "HTML", "CSS", "jQuery"],
    },
  ],
  skills: {
    "Programming languages": ["PHP", "JavaScript", "React", "Node.js", "HTML", "CSS"],
    Frameworks: ["Laravel", "CodeIgniter"],
    Databases: ["MySQL", "MSSQL", "PostgreSQL", "Prisma"],
    "Web development": ["AJAX", "JSON"],
    "Front-end": ["jQuery", "Bootstrap"],
    "Task management": ["Agile methodology", "Jira", "ClickUp"],
    "Other tools": ["Git", "Azure", "Docker", "Cron jobs", "WinSCP"],
  },
  soft: [
    "Problem-solving and debugging",
    "Collaboration and teamwork",
    "Adaptability to new technologies",
    "Time management for meeting deadlines",
  ],
};

// ───────── helpers ─────────
const normalize = (s) =>
  ` ${s.toLowerCase().replace(/[^a-z0-9+#.\s]/g, " ").replace(/\.(?=\s|$)/g, " ").replace(/\s+/g, " ").trim()} `;

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 2;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
  return dp[a.length][b.length];
}

// score = how well the question matches a list of keywords
function score(text, tokens, keywords) {
  let s = 0;
  for (const kw of keywords) {
    if (text.includes(` ${kw} `)) {
      s += kw.includes(" ") ? 3 : 2;
    } else if (!kw.includes(" ") && kw.length >= 5) {
      // forgive one typo ("educaton", "projcts")
      if (tokens.some((t) => t.length >= 5 && editDistance(t, kw) <= 1)) s += 1;
    }
  }
  return s;
}

const bullets = (arr) => arr.map((x) => `• ${x}`).join("\n");

// every tech we can talk about -> where it appears
const TECH = [
  ["php", "PHP", "Programming languages"],
  ["javascript", "JavaScript", "Programming languages"],
  ["js", "JavaScript", "Programming languages"],
  ["react", "React", "Programming languages"],
  ["reactjs", "React", "Programming languages"],
  ["node", "Node.js", "Programming languages"],
  ["nodejs", "Node.js", "Programming languages"],
  ["node.js", "Node.js", "Programming languages"],
  ["html", "HTML", "Programming languages"],
  ["css", "CSS", "Programming languages"],
  ["laravel", "Laravel", "Frameworks"],
  ["codeigniter", "CodeIgniter", "Frameworks"],
  ["mysql", "MySQL", "Databases"],
  ["mssql", "MSSQL", "Databases"],
  ["postgresql", "PostgreSQL", "Databases"],
  ["postgres", "PostgreSQL", "Databases"],
  ["prisma", "Prisma", "Databases"],
  ["ajax", "AJAX", "Web development"],
  ["json", "JSON", "Web development"],
  ["jquery", "jQuery", "Front-end"],
  ["bootstrap", "Bootstrap", "Front-end"],
  ["tailwind", "Tailwind CSS", "Front-end"],
  ["agile", "Agile methodology", "Task management"],
  ["jira", "Jira", "Task management"],
  ["clickup", "ClickUp", "Task management"],
  ["git", "Git", "Other tools"],
  ["azure", "Azure", "Other tools"],
  ["docker", "Docker", "Other tools"],
  ["cron", "Cron jobs", "Other tools"],
  ["winscp", "WinSCP", "Other tools"],
  ["ionic", "Ionic", "Mobile / hybrid apps"],
  ["indexeddb", "IndexedDB", "Front-end"],
];

function techAnswer(text) {
  const found = [];
  for (const [kw, label, group] of TECH) {
    if (text.includes(` ${kw} `) && !found.some((f) => f.label === label)) found.push({ label, group });
  }
  if (!found.length) return null;
  return found
    .map(({ label, group }) => {
      const inProjects = KB.projects
        .filter((p) => p.tags.some((t) => t.toLowerCase().replace(/[^a-z]/g, "") === label.toLowerCase().replace(/[^a-z]/g, "")))
        .map((p) => p.title);
      let line = `Yes — I work with ${label} (${group.toLowerCase()}).`;
      if (inProjects.length) line += ` I've used it in: ${inProjects.join(", ")}.`;
      return line;
    })
    .join("\n");
}

// ───────── intents ─────────
const intents = [
  {
    id: "education",
    keywords: ["study", "studies", "studied", "education", "educational", "qualification", "qualifications", "degree", "degrees", "college", "university", "mca", "bca", "cgpa", "graduate", "graduated", "graduation", "academic", "academics", "periyar", "marks", "percentage", "school"],
    answer: () =>
      "Education:\n" +
      KB.education.map((e) => `• ${e.degree} — ${e.school}, ${e.period} (CGPA ${e.cgpa})`).join("\n"),
    next: ["Tell me about your projects", "Work experience", "Technical skills"],
  },
  {
    id: "projects",
    keywords: ["project", "projects", "portfolio", "work samples", "built", "applications", "apps", "showcase"],
    answer: () =>
      "Here are my featured projects:\n" +
      KB.projects.map((p) => `• ${p.title} — ${p.desc.split(".")[0]}. (${p.tags.join(", ")})`).join("\n") +
      "\n\nAsk me about any of them for more detail.",
    next: ["Tell me about MCC", "Tell me about LMS", "Tell me about trackHOS"],
  },
  ...KB.projects.map((p) => ({
    id: `project-${p.key}`,
    specific: true,
    keywords:
      p.key === "mcc" ? ["mcc", "medical coding", "medical codes", "coding codes"]
      : p.key === "lms" ? ["lms", "learning management", "learning management system"]
      : ["trackhos", "hos", "railroad", "railway", "fra", "time tracking", "time-tracking"],
    weight: 3,
    answer: () => `${p.title} (${p.category}):\n${p.desc}\nTech used: ${p.tags.join(", ")}.`,
    next: ["Tell me about your projects", "Technical skills", "Work experience"],
  })),
  {
    id: "skills",
    keywords: ["skill", "skills", "technology", "technologies", "tech", "tech stack", "stack", "tools", "languages", "programming", "frameworks", "framework", "database", "databases", "expertise", "proficient", "know", "technical"],
    answer: () =>
      "My technical skills:\n" +
      Object.entries(KB.skills).map(([g, items]) => `• ${g}: ${items.join(", ")}`).join("\n"),
    next: ["Tell me about your projects", "Work experience", "Soft skills"],
  },
  {
    id: "experience",
    keywords: ["experience", "experiences", "work", "worked", "working", "job", "jobs", "career", "company", "companies", "employer", "role", "roles", "years", "current", "currently", "present", "employment", "organization", "organisations", "organizations", "previous", "fresher", "experienced", "seniority"],
    answer: (text) => {
      const wantsCurrent = /\b(current|currently|present|now)\b/.test(text);
      const list = wantsCurrent ? KB.experience.slice(0, 1) : KB.experience;
      return (
        (wantsCurrent ? "Currently:\n" : "I have 5+ years of experience across 3 companies:\n") +
        list.map((e) => `• ${e.role} at ${e.company} (${e.period})\n${e.points.map((p) => `   – ${p}`).join("\n")}`).join("\n")
      );
    },
    next: ["Technical skills", "Tell me about your projects", "Education"],
  },
  {
    id: "contact",
    keywords: ["contact", "email", "mail", "phone", "number", "call", "linkedin", "reach", "connect", "message", "whatsapp", "mobile", "touch"],
    answer: () =>
      `You can reach me here:\n• Email: ${KB.email}\n• Phone: ${KB.phone}\n• LinkedIn: ${KB.linkedin}\n• Location: ${KB.location}`,
    next: ["Where are you based?", "Download CV", "What services do you offer?"],
  },
  {
    id: "location",
    keywords: ["location", "where", "based", "live", "city", "bengaluru", "bangalore", "address", "place", "relocate"],
    answer: () => `I'm based in ${KB.location}, India.`,
    next: ["How can I contact you?", "Work experience"],
  },
  {
    id: "cv",
    keywords: ["cv", "resume", "download", "curriculum"],
    answer: () => "You can download my CV from the About section — just click the “Download CV” button.",
    next: ["Education", "Work experience", "How can I contact you?"],
  },
  {
    id: "services",
    keywords: ["service", "services", "offer", "hire", "hiring", "freelance", "available", "availability", "rates", "rate", "price", "pricing", "salary", "ctc", "collaborate", "opportunity", "opportunities", "help"],
    answer: () =>
      "Based on my experience, I can help with:\n" +
      bullets([
        "Full-stack web development (front-end, back-end, database and server operations)",
        "Building and maintaining web applications with PHP, Laravel, CodeIgniter, React and Node.js",
        "Third-party API and payment-gateway integration",
        "Scalable, data-driven and compliance-focused platforms (LMS, time-tracking, coding tools)",
        "MySQL optimisation and version control with Git",
      ]) +
      `\n\nFor availability or rates, please contact me at ${KB.email} or ${KB.phone}.`,
    next: ["How can I contact you?", "Tell me about your projects", "Technical skills"],
  },
  {
    id: "soft",
    keywords: ["soft skills", "soft skill", "teamwork", "communication", "strengths", "strength", "qualities", "personality"],
    answer: () => "My soft skills:\n" + bullets(KB.soft),
    next: ["Technical skills", "Work experience"],
  },
  {
    id: "about",
    keywords: ["who", "yourself", "about you", "introduce", "introduction", "summary", "profile", "bharani", "bharathi", "tell me about you", "name"],
    answer: () =>
      `I'm ${KB.name}, a Senior Web Developer with 5+ years of experience building and maintaining websites and web applications. I'm skilled in front-end and back-end development, problem-solving, and delivering user-friendly, scalable solutions that support business growth. I work across PHP, Laravel, CodeIgniter, React and Node.js, and I've integrated third-party APIs and payment gateways.`,
    next: ["Education", "Tell me about your projects", "Work experience"],
  },
  {
    id: "greeting",
    keywords: ["hi", "hii", "hello", "hey", "hai", "namaste", "good morning", "good afternoon", "good evening", "howdy"],
    weak: true,
    answer: () => "Hi there! I'm Bharani's portfolio assistant. Ask me about studies, projects, skills, experience or how to get in touch.",
    next: ["Education", "Tell me about your projects", "Technical skills", "How can I contact you?"],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thx", "thank", "great", "awesome", "nice", "cool", "ok thanks"],
    weak: true,
    answer: () => "You're welcome! Anything else you'd like to know?",
    next: ["Education", "Tell me about your projects", "How can I contact you?"],
  },
  {
    id: "bye",
    keywords: ["bye", "goodbye", "see you", "later"],
    weak: true,
    answer: () => "Thanks for stopping by! Feel free to reach out anytime.",
    next: [],
  },
];

const FALLBACK = {
  text: "I'm not sure about that one yet. I can tell you about my education, projects, technical skills, work experience, or how to contact me — what would you like to know?",
  next: ["Education", "Tell me about your projects", "Technical skills", "Work experience"],
};

export function getReply(question) {
  const text = normalize(question);
  const tokens = text.trim().split(" ").filter(Boolean);

  // direct "do you know X?" technology questions
  const tech = techAnswer(text);

  const scored = intents
    .map((i) => ({ i, s: score(text, tokens, i.keywords) * (i.weight || 1) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  let picked = [];
  if (scored.length) {
    const top = scored[0].s;
    picked = scored.filter((x) => x.s >= Math.max(1, top * 0.5)).slice(0, 2).map((x) => x.i);
    // greetings / thanks only count when nothing more useful matched
    const strong = picked.filter((i) => !i.weak);
    if (strong.length) picked = strong;
    // "do you know Laravel?" -> the technology answer, not the whole skills list
    if (tech) picked = picked.filter((i) => i.id !== "skills");
    // a specific project beats the generic project overview
    if (picked.some((i) => i.specific)) picked = picked.filter((i) => i.id !== "projects");
  }

  const parts = [];
  if (tech && !picked.some((i) => i.id === "skills")) parts.push(tech);
  parts.push(...picked.map((i) => i.answer(text)));

  if (!parts.length) return FALLBACK;
  const next = (picked[0] && picked[0].next) || ["Education", "Tell me about your projects", "Technical skills", "How can I contact you?"];
  return { text: parts.join("\n\n"), next };
}

export const welcome = {
  text: "Hi! I'm Bharani's portfolio assistant. Ask me about my studies, projects, skills, experience or how to contact me.",
  next: ["Education", "Tell me about your projects", "Technical skills", "Work experience", "How can I contact you?"],
};
