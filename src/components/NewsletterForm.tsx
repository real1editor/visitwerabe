"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export function NewsletterForm() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Subscription failed.");
      setState("done");
      setMessage(data.message ?? "You're subscribed.");
      setEmail("");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : t("common.tryAgain"));
    }
  }

  if (state === "done") {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-300">
        <Check className="h-5 w-5" /> {message}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <div className="flex gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-label={t("newsletter.placeholder")}
          placeholder={t("newsletter.placeholder")}
          className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-gold"
        />
        <button type="submit" disabled={state === "loading"} aria-label={t("newsletter.subscribe")} className="rounded-full bg-gold px-4 py-3 text-obsidian">
          <Send className="h-4 w-4" />
        </button>
      </div>
      {state === "error" ? <p className="text-xs text-red-400">{message}</p> : null}
    </form>
  );
}
