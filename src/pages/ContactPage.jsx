import { Mail, Phone, MapPin, Link2 } from "lucide-react";
import Chatbot from "../components/Chatbot";

// Note: lucide-react 1.0 removed all trademarked brand icons (LinkedIn,
// GitHub, etc). Link2 is a neutral stand-in for LinkedIn — swap in a real
// brand logo (e.g. from simple-icons) if you want the authentic mark back.
// No GitHub link was on the resume, so that row was removed — add it
// back here if you have one.
const contactInfo = [
  { icon: Mail, label: "Email", value: "bharanibharath3004i@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 80568 35349" },
  { icon: MapPin, label: "Location", value: "Bengaluru" },
  {
    icon: Link2,
    label: "LinkedIn",
    value: "linkedin.com/in/bharani-bharathi-503213274",
  },
];

// Google's no-API-key embed endpoint — works out of the box, no billing
// or Maps API key needed. Swap the q= value for your exact address, or
// replace the whole iframe src with a "Share > Embed a map" link from
// Google Maps if you want a pinned, zoomed-in view.
const MAP_EMBED_SRC =
  "https://maps.google.com/maps?q=KR+Puram+Railway+Station,+Bengaluru,+Karnataka,+India&t=&z=16&ie=UTF8&iwloc=&output=embed";

export default function ContactPage() {
  return (
    <div className="px-5 sm:px-8 md:px-10 py-8 md:py-10">
      <h1 className="text-3xl font-bold gradient-text mb-1">Contact Me</h1>
      <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
        I'd love to hear from you. Let's connect!
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_340px] gap-6 items-start">
        {/* Info list */}
        <div className="flex flex-col gap-3">
          {contactInfo.map(({ icon: Icon, label, value }) => (
            <div key={label} className="card flex items-center gap-3 px-4 py-3">
              <div className="w-9 h-9 rounded-lg accent-gradient flex items-center justify-center shrink-0">
                <Icon size={15} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {label}
                </p>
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

        {/* Map */}
        <div className="card h-64 sm:h-80 lg:h-[420px] overflow-hidden relative">
          <iframe
            title="Location map — Bengaluru, Karnataka, India"
            src={MAP_EMBED_SRC}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Chatbot */}
        <Chatbot />
      </div>
    </div>
  );
}
