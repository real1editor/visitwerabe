"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

export function StayConnectedBanner() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Subscription failed.");
      setState("done");
      setMsg(data.message || "You're subscribed.");
      setEmail("");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  return (
    <section className="bg-obsidian px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1680px]">
        <div className="relative overflow-hidden rounded-[28px] border border-[#5a3a24]/40 bg-gradient-to-r from-[#3a2416] via-[#2a1d14] to-[#1a1612] px-6 py-8 sm:px-10 sm:py-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,179,8,0.12),transparent_45%)]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Stay connected</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Get Werabe news &amp; updates by email
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/62">Stories, events, and travel updates from the heart of Silt&apos;e Zone. No spam.</p>
            </div>
            <div className="lg:col-span-7">
              {state === "done" ? (
                <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-300">{msg}</div>
              ) : (
                <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="home-newsletter" className="sr-only">Email address</label>
                  <input
                    id="home-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="min-w-0 flex-1 rounded-full border border-white/10 bg-[#120f0d]/80 px-6 py-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-gold/60 focus:ring-1 focus:ring-gold/30"
                  />
                  <button type="submit" disabled={state === "loading"} className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#c81f1f] disabled:opacity-70">
                    {state === "loading" ? "Subscribing..." : "Subscribe"} <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
              {state === "error" ? <p className="mt-2 text-xs text-red-400">{msg}</p> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
