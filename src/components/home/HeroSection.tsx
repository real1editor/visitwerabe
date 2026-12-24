"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    image: "/images/worabe-skyline.svg",
    eyebrow: "CENTRAL ETHIOPIA CULTURAL HEARTLAND",
    titleAm: "ወደ ወራቤ እንኳን ደህና መጡ!",
    titleEn: "WELCOME TO WERABE!",
    accentLead: "A celebration of",
    accent: "Malkoza & Eid Heritage",
    body: "Where Silte tradition, highland beauty, and warm hospitality meet in the heart of Central Ethiopia.",
  },
  {
    image: "/images/worabe-city.svg",
    eyebrow: "CENTRAL ETHIOPIA CULTURAL HEARTLAND",
    titleAm: "የስልጤ ልብ ወደ ሆነው ወራቤ",
    titleEn: "THE HEART OF SILT'E",
    accentLead: "Rooted in",
    accent: "Faith, Craft & Community",
    body: "From the Saturday market to the cultural museum, Werabe welcomes you with stories in every street.",
  },
  {
    image: "/images/silte-lake.svg",
    eyebrow: "CENTRAL ETHIOPIA CULTURAL HEARTLAND",
    titleAm: "ተፈጥሮና ባህል ይገናኛሉ",
    titleEn: "WHERE NATURE MEETS HERITAGE",
    accentLead: "Journey through",
    accent: "Lakes, Falls & Highlands",
    body: "Discover the landscapes and living traditions that make Silte Zone unforgettable.",
  },
];

export function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 5600);
    return () => window.clearInterval(t);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative isolate min-h-[94svh] overflow-hidden bg-obsidian text-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0.45, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.55 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image src={slide.image} alt="Werabe, Silte Zone" fill priority={index === 0} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0A] via-[#0B0B0A]/78 to-[#0B0B0A]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-transparent to-[#0B0B0A]/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left_center,rgba(0,0,0,0.25),transparent_60%)]" />

      <div className="relative mx-auto flex min-h-[94svh] w-full max-w-[1680px] flex-col justify-end px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24">
        <div className="max-w-4xl">
          <motion.p key={`ey-${index}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-[11px] font-semibold uppercase tracking-[0.34em] text-gold sm:text-xs">
            {slide.eyebrow}
          </motion.p>

          <div className="mt-7 space-y-3">
            <motion.p key={`am-${index}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="font-ethiopic text-3xl font-medium leading-[1.15] text-white/95 sm:text-4xl md:text-5xl lg:text-[3.6rem]" lang="am">
              {slide.titleAm}
            </motion.p>
            <motion.h1 key={`en-${index}`} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="max-w-5xl font-display text-5xl font-semibold uppercase leading-[0.92] tracking-[-0.025em] text-white sm:text-6xl md:text-7xl lg:text-[5.8rem]">
              {slide.titleEn}
            </motion.h1>
          </div>

          <motion.p key={`ac-${index}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="mt-7 font-display text-2xl italic sm:text-3xl md:text-[2.5rem]">
            <span className="text-white/68">{slide.accentLead} </span>
            <span className="text-gold">{slide.accent}</span>
          </motion.p>

          <motion.p key={`body-${index}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-6 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
            {slide.body}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/destinations" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-obsidian shadow-sm transition hover:bg-[#f2f2f2]">
              Explore Destinations <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/culture" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold">
              Discover Our Culture
            </Link>
          </motion.div>

          <div className="mt-12 flex items-center gap-3">
            {slides.map((s, i) => (
              <button key={s.titleEn} type="button" aria-label={`Slide ${i + 1}`} onClick={() => setIndex(i)} className={`h-[3px] rounded-full transition-all ${i === index ? "w-10 bg-gold" : "w-5 bg-white/28 hover:bg-white/55"}`} />
            ))}
            <span className="ml-3 text-xs tracking-[0.2em] text-white/45">
              <span className="text-gold">{String(index + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
