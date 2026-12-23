"use client";

import { useEffect, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInstallButton() {
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  const [showIos, setShowIos] = useState(false);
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

  if (installed) return null;

  async function install() {
    if (prompt) {
      await prompt.prompt();
      setPrompt(null);
      return;
    }
    setShowIos(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={install}
        className="hidden items-center gap-2 rounded-full border border-gold/40 px-3 py-2 text-xs font-semibold text-gold hover:bg-gold/10 md:inline-flex"
      >
        <Download className="h-4 w-4" /> {t("common.installApp")}
      </button>
      {showIos ? (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4"
          onClick={() => setShowIos(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setShowIos(false);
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
            aria-labelledby="pwa-install-title"
            className="w-full max-w-md rounded-3xl border border-white/10 bg-charcoal p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="pwa-install-title" className="text-xl font-semibold">{t("common.installApp")} — Visit Werabe</h3>
              <button type="button" autoFocus onClick={() => setShowIos(false)} aria-label={t("common.close")}><X className="h-5 w-5" /></button>
            </div>
            <p className="muted mt-3 text-sm">On iPhone or iPad: tap the Share icon in Safari, choose “Add to Home Screen”, then confirm.</p>
            <button type="button" onClick={() => setShowIos(false)} className="mt-5 w-full rounded-full bg-gold px-4 py-3 text-sm font-semibold text-obsidian">{t("common.close")}</button>
          </div>
        </div>
      ) : null}
    </>
  );
}
