import { User, Mail, Phone, MapPin, GraduationCap } from "lucide-react";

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

export default function AboutPage() {
  return (
    <div className="px-5 sm:px-8 md:px-10 py-8 md:py-10">
      <h1 className="text-3xl font-bold gradient-text mb-6">About Me</h1>

      <p className="leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
        Web developer with 5+ years of experience developing and maintaining
        websites and web applications. Skilled in front-end and back-end
        development, problem-solving, and delivering user-friendly, scalable
        solutions that support business growth.
      </p>
      <p className="leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
        Comfortable across the stack with PHP, Laravel, CodeIgniter, React
        and Node.js, and experienced integrating third-party APIs, payment
        gateways, and building compliant, data-driven platforms.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {infoCards.map(({ icon: Icon, label, value }) => (
          <div key={label} className="card flex items-center gap-3 px-4 py-4">
            <div className="w-10 h-10 rounded-lg accent-gradient flex items-center justify-center shrink-0">
              <Icon size={17} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}</p>
              <p
                className="text-sm font-medium truncate"
                style={{ color: "var(--text-primary)" }}
              >
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
        Education
      </h2>
      <div className="flex flex-col gap-4">
        {education.map(({ degree, school, period }) => (
          <div key={degree} className="card flex items-start gap-4 px-5 py-4">
            <div className="w-10 h-10 rounded-lg accent-gradient flex items-center justify-center shrink-0">
              <GraduationCap size={18} className="text-white" />
            </div>
            <div>
              <p className="font-medium" style={{ color: "var(--text-primary)" }}>
                {degree}
              </p>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {school}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
                {period}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
