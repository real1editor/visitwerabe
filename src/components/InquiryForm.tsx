"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

export function InquiryForm() {
  const { t } = useI18n();
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not send inquiry.");
      setState("done");
      setMessage(data.message ?? "Thank you. We will be in touch.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  if (state === "done") return <p className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-300">{message}</p>;

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-3xl border border-white/10 bg-charcoal p-5">
      <input name="name" required aria-label="Full name" placeholder="Full name" className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-gold" />
      <input name="email" type="email" required aria-label="Email" placeholder="Email" className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-gold" />
      <input name="company" aria-label="Company / organisation" placeholder="Company / organisation" className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-gold" />
      <textarea name="message" required rows={4} aria-label="Tell us about your project" placeholder="Tell us about your project" className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-gold" />
      <button type="submit" disabled={state === "loading"} className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian">{state === "loading" ? "Sending…" : t("common.send")}</button>
      {state === "error" ? <p className="text-xs text-red-400">{message}</p> : null}
    </form>
  );
}
