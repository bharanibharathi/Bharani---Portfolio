import { Mail, Phone, MapPin, Link2 } from "lucide-react";
import Reveal from "../components/Reveal";
import { tints } from "../components/tints";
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
    <div className="px-5 sm:px-10 lg:px-16 xl:px-24 py-16 md:py-24">
      <Reveal className="mb-10">
        <h1 className="section-title text-3xl font-bold gradient-text mb-2">Contact Me</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          I'd love to hear from you. Let's connect!
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_340px] gap-10 items-start">
        {/* Info list: soft rows, no boxes */}
        <div className="flex flex-col gap-5">
          {contactInfo.map(({ icon: Icon, label, value }, i) => (
            <Reveal key={label} from="left" delay={i * 100} className="flex items-center gap-4">
              <span className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center shadow-sm ${tints[i]}`} style={{ color: "var(--accent-text)" }}>
                <Icon size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}</p>
                <p className="text-sm font-medium break-words" style={{ color: "var(--text-primary)" }}>{value}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Map in a pastel offset frame */}
        <Reveal from="zoom" delay={150} className="relative">
          <div className="absolute -inset-3 rounded-[2.4rem] rotate-2 tint-lilac" />
          <div className="relative h-64 sm:h-80 lg:h-[420px] overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
            <iframe
              title="Location map — Bengaluru, Karnataka, India"
              src={MAP_EMBED_SRC}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        {/* Chatbot */}
        <Reveal from="right" delay={250}>
          <Chatbot />
        </Reveal>
      </div>
    </div>
  );
}
