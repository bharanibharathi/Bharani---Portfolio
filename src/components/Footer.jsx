import {
  Smartphone,
  SunMoon,
  PenTool,
  Bot,
  MapPin,
  Code2,
} from "lucide-react";

const features = [
  { icon: Smartphone, label: "Responsive Design" },
  { icon: SunMoon, label: "Dark / Light Mode" },
  { icon: PenTool, label: "Easy Customization" },
  { icon: Bot, label: "Chatbot Integration" },
  { icon: MapPin, label: "Google Maps Integration" },
  { icon: Code2, label: "Built with React" },
];

export default function Footer() {
  return (
    <footer
      className="px-6 md:px-10 py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
      style={{ borderTop: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-sidebar)" }}
    >
      {features.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex items-center gap-2 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          <Icon size={16} className="text-purple-400" />
          {label}
        </div>
      ))}
    </footer>
  );
}
