"use client";

import Link from "next/link";
import { news } from "@/data/news";
import { useI18n } from "@/i18n/I18nProvider";

const categoryKeys = {
  culture: "news.cultureEvents",
  tourism: "news.tourism",
  infrastructure: "news.infrastructure",
  announcement: "news.announcements",
} as const;

export function LiveTicker() {
  const { t } = useI18n();
  const items = [...news, ...news];
  return (
    <div className="bg-obsidian px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1680px]">
        <div className="flex items-center gap-4 overflow-hidden rounded-full border border-border bg-[#141312] px-3 py-2.5 sm:px-4">
          <span className="flex shrink-0 items-center gap-2.5 rounded-full bg-[#1a1412] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-crimson" />
            </span>
            <span className="text-crimson">Live</span>
            <span className="hidden text-white/80 sm:inline">Updates</span>
          </span>
          <div className="ticker-track relative min-w-0 flex-1 overflow-hidden">
            <div className="ticker-move flex w-max animate-marquee gap-10 pr-10">
              {items.map((item, index) => (
                <Link key={`${item.slug}-${index}`} href={`/news/${item.slug}`} className="group flex items-center gap-3 whitespace-nowrap text-[12px]">
                  <span className="font-medium text-white/85 transition group-hover:text-white">{item.title}</span>
                  <span className="rounded-sm bg-white/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/70">
                    {t(categoryKeys[item.category])}
                  </span>
                  <span className="text-white/35">•</span>
                  <span className="text-white/45">{item.date}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
