import { useState, useRef, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! Ask me anything about Arafat's research, education, or publications." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: nextMessages
            .filter((m) => m.role !== "assistant" || nextMessages.indexOf(m) !== 0)
            .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "The AI could not respond.");
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", content: err.message }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") send();
  };

  return (
    <>
      {open && (
        <div className="chat-panel">
          <div className="chat-head">
            <span>Ask about my research</span>
            <button className="btn" style={{ padding: "2px 8px", border: "none" }} onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </div>
          <div className="chat-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div className={`chat-msg ${m.role === "user" ? "user" : "bot"}`} key={i}>{m.content}</div>
            ))}
            {loading && <div className="chat-msg bot">Thinking…</div>}
          </div>
          <div className="chat-input-row">
            <input
              type="text"
              placeholder="Type a question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <button className="btn btn-primary" onClick={send} disabled={loading}>Send</button>
          </div>
        </div>
      )}
      <button className="chat-bubble" onClick={() => setOpen(!open)} aria-label="Open AI chat">
        {open ? "✕" : "AI"}
      </button>
    </>
  );
}
