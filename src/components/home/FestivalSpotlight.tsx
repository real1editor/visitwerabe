"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const greetings = [
  { lang: "English", text: "Welcome to Werabe" },
  { lang: "አማርኛ", text: "እንኳን ወደ ወራቤ በደህና መጡ" },
  { lang: "ስልጥኛ", text: "ኑ ወሬቤ ሙስኬ" },
];

export function FestivalSpotlight() {
  const [gIndex, setGIndex] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setGIndex((i) => (i + 1) % greetings.length), 2600);
    return () => window.clearInterval(t);
  }, []);
  const g = greetings[gIndex];

  return (
    <section className="bg-[#100F0E] py-20 text-white sm:py-28">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="min-h-[2.5rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={g.lang}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="font-display text-xl text-white/80 sm:text-2xl"
                lang={g.lang === "English" ? "en" : "am"}
              >
                <span className="mr-2 text-gold/70">{g.text}</span>
                <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-white/35">{g.lang}</span>
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.34em] text-gold">Come in Eid &amp; Harvest Season</p>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            A culture that welcomes you in.
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-white/66 sm:text-lg">
            In Werabe, celebration is communal. From the prayers and generosity of Eid and Arefa to the color of Malkoza, the Silt&apos;e Zone invites you to share food, music, and the warmth of a place that remembers its guests.
          </p>
          <Link href="/culture" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-gold/60 underline-offset-8 transition hover:text-gold">
            Read More <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <div className="relative overflow-hidden rounded-[30px] border border-gold/35 bg-gradient-to-b from-[#1d1a14] to-[#121110] p-8 shadow-[0_0_80px_rgba(234,179,8,0.10)] sm:p-10">
            <div className="absolute -top-24 right-10 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center">
              <div className="relative mx-auto h-40 w-40 shrink-0 overflow-hidden rounded-full border-2 border-gold/50 bg-obsidian sm:mx-0">
                <Image src="/images/enset-hospitality.svg" alt="Silt'e cultural heritage" fill sizes="160px" className="object-cover" />
                <div className="absolute inset-0 ring-1 ring-inset ring-gold/20 rounded-full" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">Cultural Heritage Recognition</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">Silt&apos;e Living Heritage</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Honoring the traditions, crafts, language, and hospitality that make Werabe and the Silt&apos;e Zone a cultural heartland of Central Ethiopia.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-gold/60" />
                  <span className="font-display text-sm italic text-gold/90">Werabe, Silt&apos;e Zone</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
