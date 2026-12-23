"use client";

import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

type Message = { role: "user" | "assistant"; content: string };
const starters = ["Plan a 2-day Worabe itinerary", "What festivals should I see?", "How do I get to Worabe from Addis?", "Which hotels suit a quiet stay?"];

export function WerabeChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const { lang, t } = useI18n();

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
        body: JSON.stringify({ messages: next, language: lang }),
      });
      const data = await response.json();
      setMessages([...next, { role: "assistant", content: data.reply ?? "I could not answer that just now." }]);
    } catch {
      setMessages([...next, { role: "assistant", content: `Connection error. ${t("common.tryAgain")}` }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-charcoal p-5">
      <div className="flex items-center gap-2 text-gold"><Sparkles className="h-5 w-5" /><h2 className="text-lg font-semibold text-white">Werabe AI travel concierge</h2></div>
      <div role="log" aria-live="polite" aria-label="Werabe AI conversation" className="mt-4 h-[340px] space-y-3 overflow-y-auto pr-2">
        {messages.length === 0 ? <p className="muted text-sm">Ask about routes, hotels, culture, festivals or building an itinerary.</p> : null}
        {messages.map((message, index) => (
          <div key={index} className={`max-w-[85%] rounded-2xl p-3 text-sm ${message.role === "user" ? "ms-auto bg-gold text-obsidian" : "bg-white/10 text-white/80"}`}>{message.content}</div>
        ))}
        {loading ? <p className="text-xs text-gold">Thinking…</p> : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {starters.map((starter) => <button key={starter} onClick={() => send(starter)} className="rounded-full border border-white/15 px-3 py-1 text-[10px] text-white/60 hover:border-gold">{starter}</button>)}
      </div>
      <form onSubmit={(event) => { event.preventDefault(); send(input); }} className="mt-3 flex gap-2">
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask a question…" className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-gold" />
        <button type="submit" className="rounded-full bg-gold px-4 text-obsidian" aria-label={t("common.send")}><Send className="h-4 w-4" /></button>
      </form>
    </div>
  );
}
