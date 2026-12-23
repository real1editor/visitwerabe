"use client";

import Image from "next/image";
import Link from "next/link";
import { news } from "@/data/news";
import { SectionHeader } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";

const categoryKeys = {
  culture: "news.cultureEvents",
  tourism: "news.tourism",
  infrastructure: "news.infrastructure",
  announcement: "news.announcements",
} as const;

export function NewsHub() {
  const { t } = useI18n();
  const featured = news.find((item) => item.featured) ?? news[0];
  const side = news.filter((item) => item.slug !== featured.slug).slice(0, 3);
  return (
    <section className="wrap py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader eyebrow="Newsroom" title="Latest news & announcements" description="Official updates, cultural milestones and tourism stories from Silte Zone." />
        <Link href="/news" className="text-sm font-semibold text-gold">See all news →</Link>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <Link href={`/news/${featured.slug}`} className="group relative min-h-[420px] overflow-hidden rounded-3xl lg:col-span-3">
          <Image src={featured.image} alt={featured.title} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
            <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-wider">
              <span className="rounded-full bg-gold px-2 py-1 text-obsidian">{t(categoryKeys[featured.category])}</span>
              {featured.featured ? <span className="rounded-full bg-crimson px-2 py-1">Featured</span> : null}
            </div>
            <h3 className="mt-4 max-w-2xl text-2xl font-semibold md:text-3xl">{featured.title}</h3>
            <p className="mt-2 max-w-xl text-sm text-white/70">{featured.excerpt}</p>
            <p className="mt-4 text-xs text-white/70"><span className="text-gold">{t("common.ec")}</span> {featured.ethiopianDate} · <span className="text-gold">{t("common.gregorian")}</span> {featured.date}</p>
          </div>
        </Link>
        <div className="grid gap-4 lg:col-span-2">
          {side.map((item) => (
            <Link key={item.slug} href={`/news/${item.slug}`} className="group flex gap-4 rounded-2xl border border-white/10 bg-charcoal p-3">
              <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl">
                <Image src={item.image} alt={item.title} fill sizes="112px" className="object-cover transition group-hover:scale-105" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-gold">{t(categoryKeys[item.category])}</p>
                <h4 className="mt-1 line-clamp-2 text-sm font-semibold">{item.title}</h4>
                <p className="mt-2 text-[11px] text-white/60"><span className="text-gold">{t("common.ec")}</span> {item.ethiopianDate} · <span className="text-gold">{t("common.gregorian")}</span> {item.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
