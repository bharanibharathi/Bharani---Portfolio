import { useState } from "react";
import { Bot, Send } from "lucide-react";

const quickReplies = [
  "What technologies do you use?",
  "Tell me about your projects",
  "What services do you offer?",
  "How can I contact you?",
];

const initialMessages = [
  { from: "bot", text: "Hi! I'm your Chatbot. How can I help you today?" },
];

export default function Chatbot() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const send = (text) => {
    const value = text ?? input;
    if (!value.trim()) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text: value },
      {
        from: "bot",
        text: "Thanks for your message! I'll get back to you shortly. Feel free to reach out directly via the contact details as well.",
      },
    ]);
    setInput("");
  };

  return (
    <div className="card flex flex-col w-full max-w-sm h-96 sm:h-[420px] overflow-hidden">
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
          <p className="text-xs text-green-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Online
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[80%] text-sm px-3 py-2 rounded-xl ${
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

        {messages.length === 1 && (
          <div className="flex flex-col gap-2 mt-2">
            {quickReplies.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="self-end accent-gradient text-white text-xs font-medium px-3 py-2 rounded-lg text-right hover:opacity-90 transition-opacity"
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
          placeholder="Ask me anything..."
          className="flex-1 text-sm rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-purple-500"
          style={{ backgroundColor: "var(--bg-card-hover)", color: "var(--text-primary)" }}
        />
        <button
          onClick={() => send()}
          className="w-9 h-9 rounded-lg accent-gradient flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"
        >
          <Send size={15} className="text-white" />
        </button>
      </div>
    </div>
  );
}
