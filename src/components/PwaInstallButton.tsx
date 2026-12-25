"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInstallButton() {
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [installed, setInstalled] = useState(false);
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function handleClick() {
    if (prompt) {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
      setPrompt(null);
      return;
    }
    setShowDialog(true);
  }

  useEffect(() => {
    if (!showDialog) return;
    const first = dialogRef.current?.querySelector<HTMLElement>("button");
    first?.focus();
  }, [showDialog]);

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={t("common.installApp")}
        title={t("common.installApp")}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white/90 transition hover:border-gold/50 hover:bg-gold/10 hover:text-gold ${
          installed ? "opacity-70" : ""
        }`}
      >
        <BookOpen className="h-[18px] w-[18px]" />
      </button>

      {showDialog ? (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setShowDialog(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setShowDialog(false);
            if (event.key === "Tab" && dialogRef.current) {
              const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'));
              const first = focusables[0];
              const last = focusables[focusables.length - 1];
              if (first && last) {
                if (event.shiftKey && document.activeElement === first) {
                  event.preventDefault();
                  last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                  event.preventDefault();
                  first.focus();
                }
              }
            }
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-guide-title"
            className="w-full max-w-md rounded-3xl border border-border bg-charcoal p-6 text-white shadow-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Visit Werabe</p>
                <h3 id="quick-guide-title" className="mt-2 font-display text-2xl font-semibold">
                  {t("common.quickGuide")}
                </h3>
              </div>
              <button type="button" onClick={() => setShowDialog(false)} aria-label={t("common.close")} className="rounded-full p-2 text-white/60 hover:bg-white/5 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-7 text-white/70">{t("common.quickGuideBody")}</p>
            <div className="mt-5 rounded-2xl border border-border bg-obsidian/60 p-4 text-sm text-white/75">
              <p className="font-medium text-white">Install for offline access</p>
              <p className="mt-1 text-xs leading-6 text-white/60">On iPhone/iPad: Share &rarr; Add to Home Screen. On desktop browsers, use the browser install option when available.</p>
            </div>
            <button type="button" onClick={() => setShowDialog(false)} className="mt-6 w-full rounded-full bg-gold px-4 py-3 text-sm font-semibold text-obsidian transition hover:bg-[#f0c84a]">
              {t("common.close")}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
