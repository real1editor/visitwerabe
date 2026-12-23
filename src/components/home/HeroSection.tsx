"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export function HeroSection() {
  const { t } = useI18n();
  return (
    <section className="relative isolate min-h-[88svh] overflow-hidden bg-obsidian text-white">
      <Image
        src="/images/worabe-skyline.svg"
        alt="Highland ridges and cultivated slopes of the Silte Zone"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/30 via-obsidian/60 to-obsidian" />
      <div className="wrap relative flex min-h-[88svh] flex-col justify-end pb-24 pt-28">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-flex rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {t("home.heroEyebrow")}
          </span>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-tight md:text-7xl">
            {t("home.heroTitle")}
          </h1>
          <p className="mt-3 text-lg text-white/80 md:text-2xl" lang="am">ወደ ወራቤ እንኳን ደህና መጡ!</p>
          <p className="mt-1 text-lg text-white/60" lang="stv">ባይ ገዛ ወራቤ!</p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
            {t("home.heroDescription")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/destinations" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-obsidian hover:bg-yellow-300">
              {t("common.exploreDestinations") ?? "Explore Destinations"} <ArrowRight className="h-4 w-4 rtl-flip" />
            </Link>
            <Link href="/culture" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-gold">
              {t("common.discoverCulture") ?? "Discover Silte Culture"}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
