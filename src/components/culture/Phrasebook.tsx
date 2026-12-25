"use client";

import { useState } from "react";
import { Languages, Volume2 } from "lucide-react";

const phrases = [
  { en: "Welcome to Werabe", stv: "ኑ ወሬቤ ሙስኬ", am: "እንኳን ወደ ወራቤ በደህና መጡ", phonetic: "Nu Werabe mus-keh" },
  { en: "Hello / Peace", stv: "ሰላም", am: "ሰላም", phonetic: "Sa-lam" },
  { en: "Thank you", stv: "ሽኩር", am: "አመሰግናለሁ", phonetic: "Shi-kur" },
  { en: "How are you?", stv: "ደኅና ነህ?", am: "ደህና ነህ?", phonetic: "Deh-na neh?" },
  { en: "Where is the market?", stv: "ገበያው አብ አለ?", am: "ገበያው የት አለ?", phonetic: "Ge-be-yaw ab a-le?" },
  { en: "Would you like coffee?", stv: "ቡና ትፈልጋለህ?", am: "ቡና ትፈልጋለህ?", phonetic: "Bu-na ti-fel-ga-leh?" },
  { en: "Goodbye / Be well", stv: "ደህና ሁን", am: "ደህና ሁን", phonetic: "Deh-na hun" },
];
export function Phrasebook() {
  const [selected, setSelected] = useState(0);
  const [showAmharic, setShowAmharic] = useState(false);
  const item = phrases[selected];

  function speak() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(item.stv);
      u.lang = "am-ET";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  }

  return (
    <section className="border-t border-[#262420] bg-[#0D0C0B] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EAB308]"><Languages className="h-4 w-4" /> Language &amp; greeting</p>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Essential Silt&apos;e Phrases <span className="font-ethiopic text-[#EAB308]">(ስልጥኛ)</span></h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-white/65">A few words go a long way in Werabe. Tap a phrase to see its pronunciation and compare Silt&apos;e with Amharic.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-wrap gap-2 lg:col-span-7 lg:content-start">
            {phrases.map((p, i) => (
              <button key={p.en} type="button" onClick={() => setSelected(i)} aria-pressed={selected === i} className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${selected === i ? "bg-[#EAB308] text-[#0B0B0A]" : "border border-[#34312d] text-white/72 hover:border-[#EAB308]/50"}`}>
                {p.en}
              </button>
            ))}
          </div>
          <div className="rounded-[26px] border border-[#EAB308]/25 bg-[#161513] p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EAB308]">{item.en}</p>
                <p className="mt-3 font-ethiopic text-3xl font-medium text-white" lang="stv">{item.stv}</p>
                <p className="mt-2 font-mono text-sm text-[#EAB308]">{item.phonetic}</p>
              </div>
              <button type="button" onClick={speak} aria-label="Pronounce phrase" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#34312d] text-[#EAB308] hover:border-[#EAB308]"><Volume2 className="h-4 w-4" /></button>
            </div>
            <button type="button" onClick={() => setShowAmharic(!showAmharic)} className="mt-5 text-xs font-semibold text-white/55 underline decoration-[#EAB308]/40 underline-offset-4 hover:text-[#EAB308]">
              {showAmharic ? "Hide Amharic" : "Compare Amharic"}
            </button>
            {showAmharic ? <p className="mt-3 rounded-xl border border-[#262420] bg-[#111110] p-3 font-ethiopic text-lg text-white/80" lang="am">{item.am}</p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}