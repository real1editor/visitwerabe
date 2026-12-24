"use client";

import { useState } from "react";
import { Send, Sparkles } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const starters = [
  "Best destinations around Werabe",
  "When are Eid and Malkoza festivals?",
  "How do I travel from Addis Ababa?",
  "What traditional Silt'e food should I try?",
];

export function WerabeChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Selam! I'm Werabe AI. Ask me about places to visit, festivals, food, hotels, or how to plan your trip to Werabe and the Silt'e Zone.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m, i) => !(i === 0 && m.role === "assistant")) }),
      });
      const data = await response.json();
      setMessages([...next, { role: "assistant", content: data.reply ?? "I could not answer that just now." }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Connection issue. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#262420] bg-[#161513] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between gap-4 border-b border-[#262420] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[#EAB308]/12 text-[#EAB308]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Werabe AI travel guide</p>
            <p className="text-xs text-white/45">Grounded in Visit Werabe local knowledge</p>
          </div>
        </div>
        <span className="hidden rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 sm:inline-flex">
          Online
        </span>
      </div>

      <div role="log" aria-live="polite" aria-label="Werabe AI conversation" className="h-[420px] space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-7 sm:max-w-[78%] ${message.role === "user" ? "bg-[#EAB308] text-[#0B0B0A]" : "border border-[#2f2c28] bg-[#1C1A18] text-white/82"}`}>
              {message.content}
            </div>
          </div>
        ))}
        {loading ? (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-[#2f2c28] bg-[#1C1A18] px-4 py-3 text-sm text-[#EAB308]">Thinking...</div>
          </div>
        ) : null}
      </div>

      <div className="border-t border-[#262420] px-5 py-4 sm:px-6">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">Try asking</p>
        <div className="flex flex-wrap gap-2">
          {starters.map((starter) => (
            <button
              key={starter}
              type="button"
              onClick={() => send(starter)}
              className="rounded-full border border-[#34312D] bg-[#111110] px-3.5 py-2 text-[11px] text-white/72 transition hover:border-[#EAB308]/50 hover:text-white"
            >
              {starter}
            </button>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
          className="mt-4 flex gap-3"
        >
          <label htmlFor="werabe-ai-input" className="sr-only">Ask a question about Werabe</label>
          <input
            id="werabe-ai-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about destinations, festivals, food, or travel..."
            className="min-w-0 flex-1 rounded-full border border-[#34312D] bg-[#111110] px-5 py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#EAB308]/60 focus:ring-1 focus:ring-[#EAB308]/30"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#c81f1f] disabled:opacity-60"
          >
            Send <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}