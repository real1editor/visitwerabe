"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { news, newsCategories } from "@/data/news";
import { useI18n } from "@/i18n/I18nProvider";

const PAGE_SIZE = 3;

const categoryKeys = {
  culture: "news.cultureEvents",
  tourism: "news.tourism",
  infrastructure: "news.infrastructure",
  announcement: "news.announcements",
} as const;

export function CategoryLabel({ category }: { category: keyof typeof categoryKeys }) {
  const { t } = useI18n();
  return <>{t(categoryKeys[category])}</>;
}

export function NewsExplorer() {
  const { t } = useI18n();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const visible = news.filter((item) => {
    const inCategory = category === "all" || item.category === category;
    const inQuery = `${item.title} ${item.excerpt}`.toLowerCase().includes(query.toLowerCase());
    return inCategory && inQuery;
  });
  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function selectCategory(id: string) {
    setCategory(id);
    setPage(1);
  }

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <div className="wrap py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t("news.latest")}>
          {newsCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectCategory(item.id)}
              aria-pressed={category === item.id}
              className={`rounded-full border px-3 py-2 text-xs font-semibold ${category === item.id ? "border-gold bg-gold text-obsidian" : "border-white/15 text-white/70"}`}
            >
              {t(item.id === "all" ? "news.allUpdates" : categoryKeys[item.id as keyof typeof categoryKeys])}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2">
          <Search className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="sr-only">{t("news.search")}</span>
          <input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder={t("news.search")} className="w-40 bg-transparent text-sm outline-none" />
        </label>
      </div>

      <p className="muted mt-6 text-xs" aria-live="polite">
        {visible.length} {t("news.latest").toLowerCase()} · {t("common.page")} {currentPage} / {totalPages}
      </p>

      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {paged.map((item) => (
          <Link key={item.slug} href={`/news/${item.slug}`} className="group overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition group-hover:scale-105" />
            </div>
            <div className="p-5">
              <p className="text-[10px] uppercase tracking-wider text-gold">{t(categoryKeys[item.category])}</p>
              <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
              <p className="muted mt-2 line-clamp-3 text-sm">{item.excerpt}</p>
              <p className="mt-4 text-[11px] text-white/60">
                <span className="text-gold">{t("common.ec")}</span> {item.ethiopianDate} · <span className="text-gold">{t("common.gregorian")}</span> {item.date}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {visible.length === 0 ? <p className="mt-10 text-sm text-white/60">{t("news.noResults")}</p> : null}

      <nav className="mt-10 flex items-center justify-center gap-3" aria-label={t("news.latest")}>
        <button
          type="button"
          onClick={() => setPage((value) => Math.max(1, value - 1))}
          disabled={currentPage === 1}
          className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 disabled:opacity-40"
        >
          <span aria-hidden="true" className="inline-block rtl-flip">←</span> {t("common.previous")}
        </button>
        <span className="text-xs text-white/60">{currentPage} / {totalPages}</span>
        <button
          type="button"
          onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
          disabled={currentPage === totalPages}
          className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 disabled:opacity-40"
        >
          {t("common.next")} <span aria-hidden="true" className="inline-block rtl-flip">→</span>
        </button>
      </nav>
    </div>
  );
}
