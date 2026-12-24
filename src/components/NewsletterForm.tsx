"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export function NewsletterForm({ variant = "default" }: { variant?: "default" | "footer" }) {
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
      <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300" role="status" aria-live="polite">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-500/15">
          <Check className="h-4 w-4" />
        </span>
        <span>{message}</span>
      </div>
    );
  }

  const isFooter = variant === "footer";

  return (
    <form onSubmit={submit} className="space-y-2">
      <div className={`flex flex-col gap-3 ${isFooter ? "sm:flex-row sm:items-stretch" : "sm:flex-row"}`}>
        <label className="sr-only" htmlFor={`newsletter-email-${variant}`}>{t("newsletter.placeholder")}</label>
        <input
          id={`newsletter-email-${variant}`}
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t("newsletter.placeholder")}
          className={`min-w-0 flex-1 rounded-full border bg-[#111110] px-5 py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-gold/70 focus:ring-1 focus:ring-gold/30 ${
            isFooter ? "border-border" : "border-white/15"
          }`}
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#c81f1f] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          <span>{t("newsletter.subscribe")}</span>
          {state !== "loading" ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
      </div>
      {state === "error" ? <p className="px-1 text-xs text-red-400" role="alert">{message}</p> : null}
    </form>
  );
}
