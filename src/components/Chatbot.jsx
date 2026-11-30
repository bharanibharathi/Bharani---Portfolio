import { useEffect, useRef, useState } from "react";
import { Bot, Send } from "lucide-react";
import { getReply, welcome } from "../services/chatEngine";

export default function Chatbot() {
  const [messages, setMessages] = useState([{ from: "bot", text: welcome.text }]);
  const [suggestions, setSuggestions] = useState(welcome.next);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef(null);

  // keep the newest message in view
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, suggestions]);

  const send = (text) => {
    const value = (text ?? input).trim();
    if (!value || typing) return;
    setMessages((prev) => [...prev, { from: "user", text: value }]);
    setInput("");
    setSuggestions([]);
    setTyping(true);

    const reply = getReply(value);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text: reply.text }]);
      setSuggestions(reply.next || []);
      setTyping(false);
    }, 600);
  };

  return (
    <div className="card no-lift flex flex-col w-full max-w-sm h-[460px] sm:h-[480px] overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 py-3"
        style={{ borderBottom: "1px solid var(--border-subtle)" }}
      >
        <div className="w-9 h-9 rounded-full accent-gradient flex items-center justify-center">
          <Bot size={18} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            Chat with me
          </p>
          <p className="text-xs flex items-center gap-1 text-accent-soft">
            <span className="w-1.5 h-1.5 rounded-full accent-gradient" /> Online
          </p>
        </div>
      </div>

      {/* Messages */}
      <div ref={bodyRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[88%] text-sm px-3 py-2 rounded-xl whitespace-pre-line leading-relaxed ${
              m.from === "bot"
                ? "self-start rounded-tl-sm"
                : "self-end accent-gradient text-white rounded-tr-sm"
            }`}
            style={
              m.from === "bot"
                ? { backgroundColor: "var(--bg-card-hover)", color: "var(--text-primary)" }
                : {}
            }
          >
            {m.text}
          </div>
        ))}

        {typing && (
          <div
            className="self-start rounded-xl rounded-tl-sm px-3 py-2.5 flex gap-1"
            style={{ backgroundColor: "var(--bg-card-hover)" }}
          >
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="w-1.5 h-1.5 rounded-full animate-bounce"
                style={{ backgroundColor: "var(--text-secondary)", animationDelay: `${d * 0.15}s` }}
              />
            ))}
          </div>
        )}

        {!typing && suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-1">
            {suggestions.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="text-xs font-medium px-3 py-1.5 rounded-full border bg-white/60 transition-colors hover-border-accent"
                style={{ color: "var(--accent-text)", borderColor: "var(--border-subtle)" }}
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div
        className="flex items-center gap-2 px-3 py-3"
        style={{ borderTop: "1px solid var(--border-subtle)" }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask about studies, projects, skills..."
          className="flex-1 text-sm rounded-lg px-3 py-2 outline-none focus-accent"
          style={{ backgroundColor: "var(--bg-card-hover)", color: "var(--text-primary)" }}
        />
        <button
          onClick={() => send()}
          aria-label="Send"
          className="w-9 h-9 rounded-lg accent-gradient flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
        >
          <Send size={15} className="text-white" />
        </button>
      </div>
    </div>
  );
}
