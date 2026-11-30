import { Smartphone, PenTool, Bot, MapPin, Code2, Sparkles } from "lucide-react";

const features = [
  { icon: Smartphone, label: "Responsive Design" },
  { icon: Sparkles, label: "Smooth Animations" },
  { icon: PenTool, label: "Easy Customization" },
  { icon: Bot, label: "Chatbot Integration" },
  { icon: MapPin, label: "Google Maps Integration" },
  { icon: Code2, label: "Built with React" },
];

export default function Footer() {
  return (
    <footer className="scope-burgundy px-6 md:px-10 py-8 flex flex-wrap items-center justify-center gap-3">
      {features.map(({ icon: Icon, label }) => (
        <span
          key={label}
          className="flex items-center gap-2 text-xs sm:text-sm rounded-full bg-white/10 border border-white/25 px-4 py-2 transition-transform hover:-translate-y-0.5"
          style={{ color: "var(--text-primary)" }}
        >
          <Icon size={15} style={{ color: "var(--accent-2)" }} />
          {label}
        </span>
      ))}
      <p className="w-full text-center text-[11px] mt-3" style={{ color: "var(--text-secondary)" }}>
        © 2026 Bharani Bharathi V · All rights reserved
      </p>
    </footer>
  );
}
