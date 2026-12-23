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
    <div className="border-y border-white/10 bg-charcoal py-3">
      <div className="wrap flex items-center gap-4 overflow-hidden">
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-crimson px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> {t("ticker.liveUpdates")}
        </span>
        <div className="ticker-track relative flex-1 overflow-hidden">
          <div className="ticker-move flex w-max animate-marquee gap-8">
            {items.map((item, index) => (
              <Link key={`${item.slug}-${index}`} href={`/news/${item.slug}`} className="flex items-center gap-3 whitespace-nowrap text-xs">
                <span className="rounded-full bg-gold/10 px-2 py-1 text-[10px] uppercase tracking-wider text-gold">{t(categoryKeys[item.category])}</span>
                <span className="text-white/80">{item.title}</span>
                <span className="text-white/60"><span className="text-gold">{t("common.ec")}</span> {item.ethiopianDate} · <span className="text-gold">{t("common.gregorian")}</span> {item.date}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
