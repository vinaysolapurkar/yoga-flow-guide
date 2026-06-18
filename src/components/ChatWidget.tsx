"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function formatTimestamp(): string {
  return new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function TypingIndicator() {
  return (
    <div className="flex gap-1.5 items-center px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-[#B45309]/60 animate-bounce"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Namaste! I am your AI Yoga Guide. Ask me anything about yoga poses, sequences, breathwork, meditation, or yoga philosophy. I am here to support your practice.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [timestamps, setTimestamps] = useState<string[]>([formatTimestamp()]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, loading]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setTimestamps((prev) => [...prev, formatTimestamp()]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages,
        }),
      });

      if (!res.ok) throw new Error("API error");

      const data = (await res.json()) as { response: string };
      setMessages([...newMessages, { role: "assistant", content: data.response }]);
      setTimestamps((prev) => [...prev, formatTimestamp()]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "I apologise — I am unable to connect right now. Please try again in a moment.",
        },
      ]);
      setTimestamps((prev) => [...prev, formatTimestamp()]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat panel */}
      <div
        className={`fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[70vh] flex flex-col rounded-2xl overflow-hidden border border-[#B45309]/20 shadow-2xl shadow-black/20 transition-all duration-300 origin-bottom-right ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
        aria-hidden={!open}
        role="dialog"
        aria-label="AI Yoga Guide Chat"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#78350F] to-[#92400E] px-4 py-3 flex items-center gap-3 border-b border-[#B45309]/25 shrink-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B45309] to-[#92400E] flex items-center justify-center text-[#FFF8F0] font-bold text-sm shrink-0">
            Y
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#FFF8F0] truncate">AI Yoga Guide</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-stone-300">AI-powered · Always available</span>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="text-stone-300 hover:text-[#FFF8F0] transition-colors p-1 rounded"
            aria-label="Close chat"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto bg-[#FFF8F0] px-4 py-4 space-y-4 min-h-0">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex flex-col gap-1 ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#B45309] text-[#FFF8F0] font-medium rounded-br-sm"
                    : "bg-white text-stone-700 border border-[#B45309]/10 rounded-bl-sm shadow-sm"
                }`}
              >
                {msg.content}
              </div>
              <span className="text-xs text-stone-400 px-1">
                {timestamps[i] ?? ""}
              </span>
            </div>
          ))}

          {loading && (
            <div className="flex items-start">
              <div className="bg-white border border-[#B45309]/10 rounded-2xl rounded-bl-sm shadow-sm">
                <TypingIndicator />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="bg-[#FFF8F0] border-t border-[#B45309]/10 px-3 py-3 flex items-center gap-2 shrink-0">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about yoga poses or practice…"
            disabled={loading}
            className="flex-1 bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-[#1C1917] placeholder-stone-400 focus:border-[#B45309] focus:outline-none transition-colors disabled:opacity-50"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="w-10 h-10 rounded-xl bg-[#B45309] hover:bg-[#92400E] disabled:opacity-40 disabled:cursor-not-allowed text-[#FFF8F0] flex items-center justify-center transition-colors shrink-0"
            aria-label="Send message"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>

      {/* FAB trigger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-4 sm:right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#B45309] to-[#92400E] hover:from-[#D97706] hover:to-[#B45309] text-[#FFF8F0] shadow-lg shadow-[#B45309]/30 transition-all duration-200 hover:scale-110 flex items-center justify-center animate-pulse-terracotta"
        aria-label={open ? "Close yoga guide chat" : "Open yoga guide chat"}
        aria-expanded={open}
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>
    </>
  );
}
