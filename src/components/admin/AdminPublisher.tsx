"use client";

import { useState } from "react";

type Category = "culture" | "tourism" | "infrastructure" | "announcement";

interface PublisherDraft {
  title: string;
  excerpt: string;
  category: Category;
  date: string;
  ethiopianDate: string;
  subject: string;
  message: string;
  ctaLabel: string;
  ctaUrl: string;
}

const initialDraft: PublisherDraft = {
  title: "",
  excerpt: "",
  category: "announcement",
  date: "",
  ethiopianDate: "",
  subject: "",
  message: "",
  ctaLabel: "",
  ctaUrl: "/news",
};

const storageKey = "werabe-admin-demo-draft";

export function AdminPublisher() {
  const [draft, setDraft] = useState<PublisherDraft>(initialDraft);
  const [preview, setPreview] = useState<PublisherDraft | null>(null);
  const [status, setStatus] = useState("");
  const [broadcastStatus, setBroadcastStatus] = useState("");

  function update(field: keyof PublisherDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function validateNews() {
    if (!draft.title.trim() || !draft.excerpt.trim() || !draft.date.trim() || !draft.ethiopianDate.trim()) {
      setStatus("Add a title, excerpt, Gregorian date and E.C. date before previewing or saving.");
      return false;
    }
    return true;
  }

  function saveDraft() {
    if (!validateNews()) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(draft));
      setStatus("Demo draft saved in this browser only. It is not published.");
    } catch {
      setStatus("Demo draft could not be saved in this browser.");
    }
  }

  function loadDraft() {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) {
        setStatus("No saved demo draft found.");
        return;
      }
      const parsed = JSON.parse(raw) as Partial<PublisherDraft>;
      const keys: (keyof PublisherDraft)[] = ["title", "excerpt", "category", "date", "ethiopianDate", "subject", "message", "ctaLabel", "ctaUrl"];
      const validCategory = ["culture", "tourism", "infrastructure", "announcement"].includes(parsed.category as string);
      if (!keys.every((key) => typeof parsed[key] === "string") || !validCategory) {
        setStatus("The saved demo draft was invalid and was ignored.");
        return;
      }
      setDraft(parsed as PublisherDraft);
      setStatus("Demo draft loaded from this browser.");
    } catch {
      setStatus("The saved demo draft could not be read.");
    }
  }

  function previewNews() {
    if (!validateNews()) return;
    setPreview(draft);
    setStatus("Preview updated. No server persistence or publication occurred.");
  }

  async function previewBroadcast() {
    setBroadcastStatus("Preparing preview-only response…");
    try {
      const response = await fetch("/api/newsletter/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: draft.subject,
          message: draft.message,
          ctaLabel: draft.ctaLabel,
          ctaUrl: draft.ctaUrl,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Preview failed.");
      setBroadcastStatus(`${data.message} Delivery: ${data.delivery}; recipients: ${data.recipients}.`);
    } catch (error) {
      setBroadcastStatus(error instanceof Error ? error.message : "Preview failed.");
    }
  }

  const fieldClass = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-obsidian outline-none focus:border-gold";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={(event) => event.preventDefault()} className="rounded-3xl border border-white/10 bg-charcoal p-6">
        <h2 className="text-xl font-semibold">News / announcement</h2>
        <p className="muted mt-2 text-xs">Demo only — saved to localStorage, never published.</p>
        <div className="mt-5 grid gap-3">
          <input aria-label="Title" placeholder="Title" value={draft.title} onChange={(event) => update("title", event.target.value)} className={fieldClass} />
          <textarea aria-label="Excerpt" placeholder="Excerpt" rows={3} value={draft.excerpt} onChange={(event) => update("excerpt", event.target.value)} className={fieldClass} />
          <label className="text-xs font-semibold">Category
            <select
              value={draft.category}
              onChange={(event) => update("category", event.target.value as Category)}
              className={`${fieldClass} mt-1`}
            >
              <option value="announcement">Announcement</option>
              <option value="culture">Culture</option>
              <option value="tourism">Tourism</option>
              <option value="infrastructure">Infrastructure</option>
            </select>
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <input aria-label="Gregorian date" placeholder="Gregorian date" value={draft.date} onChange={(event) => update("date", event.target.value)} className={fieldClass} />
            <input aria-label="Ethiopian Calendar date" placeholder="E.C. date" value={draft.ethiopianDate} onChange={(event) => update("ethiopianDate", event.target.value)} className={fieldClass} />
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={previewNews} className="rounded-full bg-gold px-4 py-2 text-xs font-semibold text-obsidian">Preview</button>
            <button type="button" onClick={saveDraft} className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold">Save demo draft</button>
            <button type="button" onClick={loadDraft} className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold">Load demo draft</button>
          </div>
          <p role="status" aria-live="polite" className="text-xs text-gold">{status}</p>
        </div>
      </form>

      <div className="grid gap-6">
        <div className="rounded-3xl border border-white/10 bg-charcoal p-6">
          <h2 className="text-xl font-semibold">Newsletter broadcast preview</h2>
          <p className="muted mt-2 text-xs">Validation only — no email provider is configured.</p>
          <div className="mt-5 grid gap-3">
            <input aria-label="Subject" placeholder="Subject" value={draft.subject} onChange={(event) => update("subject", event.target.value)} className={fieldClass} />
            <textarea aria-label="Message" placeholder="Message" rows={3} value={draft.message} onChange={(event) => update("message", event.target.value)} className={fieldClass} />
            <div className="grid gap-3 sm:grid-cols-2">
              <input aria-label="CTA label" placeholder="CTA label" value={draft.ctaLabel} onChange={(event) => update("ctaLabel", event.target.value)} className={fieldClass} />
              <input aria-label="CTA URL" placeholder="CTA URL" value={draft.ctaUrl} onChange={(event) => update("ctaUrl", event.target.value)} className={fieldClass} />
            </div>
            <button type="button" onClick={previewBroadcast} className="w-fit rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-gold">Preview broadcast response</button>
            <p role="status" aria-live="polite" className="text-xs text-gold">{broadcastStatus}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-charcoal p-6">
          <h2 className="text-lg font-semibold">Article preview</h2>
          {preview ? (
            <article className="mt-4">
              <p className="text-[10px] uppercase tracking-widest text-gold">{preview.category}</p>
              <h3 className="mt-2 text-xl font-semibold">{preview.title}</h3>
              <p className="muted mt-2 text-sm">{preview.excerpt}</p>
              <p className="mt-3 text-xs text-white/70"><span className="text-gold">E.C.</span> {preview.ethiopianDate} · <span className="text-gold">Gregorian</span> {preview.date}</p>
            </article>
          ) : (
            <p className="muted mt-4 text-sm">Add a title and excerpt, then choose Preview.</p>
          )}
        </div>
      </div>
    </div>
  );
}
