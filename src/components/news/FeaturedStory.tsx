"use client";

import Image from "next/image";
import Link from "next/link";
import { news } from "@/data/news";
import { useI18n } from "@/i18n/I18nProvider";

export function DualDate({ ethiopianDate, date }: { ethiopianDate: string; date: string }) {
  const { t } = useI18n();
  return (
    <>
      <span className="text-gold">{t("common.ec")}</span> {ethiopianDate} · <span className="text-gold">{t("common.gregorian")}</span> {date}
    </>
  );
}

export function FeaturedStory() {
  const { t } = useI18n();
  const story = news.find((item) => item.featured) ?? news[0];
  return (
    <section className="wrap py-8" aria-labelledby="featured-story-title">
      <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-charcoal md:grid-cols-2">
        <div className="relative min-h-[280px]">
          <Image src={story.image} alt={story.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="p-6 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{t("news.featuredStory")} · {t("nav.news")}</p>
          <h2 id="featured-story-title" className="mt-3 text-2xl font-semibold md:text-4xl">{story.title}</h2>
          <p className="muted mt-3 text-sm leading-7">{story.excerpt}</p>
          <p className="mt-4 text-xs text-white/70"><DualDate ethiopianDate={story.ethiopianDate} date={story.date} /></p>
          <Link href={`/news/${story.slug}`} className="mt-6 inline-flex rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian">
            {t("news.readFull")} →
          </Link>
        </div>
      </div>
    </section>
  );
}
