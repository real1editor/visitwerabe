"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { news } from "@/data/news";

const filters = [
  { id: "all", label: "All updates" },
  { id: "announcement", label: "Announcements" },
  { id: "infrastructure", label: "Official Notices" },
  { id: "tourism", label: "Tourism" },
  { id: "culture", label: "Culture & Events" },
] as const;

type FilterId = (typeof filters)[number]["id"];

const labelFor: Record<string, string> = {
  culture: "Culture & Events",
  tourism: "Tourism",
  infrastructure: "Official Notices",
  announcement: "Announcements",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function CardCarousel({ images, title }: { images: string[]; title: string }) {
  const safe = images.length ? images : ["/images/worabe-city.svg"];
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + safe.length) % safe.length);
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1918]">
      <Image src={safe[i]} alt={title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      {safe.length > 1 && (
        <>
          <div className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">{i + 1}/{safe.length}</div>
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button type="button" aria-label="Previous image" onClick={(e) => { e.preventDefault(); go(-1); }} className="grid h-9 w-9 place-items-center rounded-full bg-black/45 text-white backdrop-blur hover:bg-black/65">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Next image" onClick={(e) => { e.preventDefault(); go(1); }} className="grid h-9 w-9 place-items-center rounded-full bg-black/45 text-white backdrop-blur hover:bg-black/65">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export function NewsExplorer() {
  const [filter, setFilter] = useState<FilterId>("all");
  const items = useMemo(() => (filter === "all" ? news : news.filter((n) => n.category === filter)), [filter]);
  const featured = items[0] ?? news[0];
  const rest = items.filter((n) => n.slug !== featured.slug);

  return (
    <section className="bg-obsidian py-14 text-white sm:py-16">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${active ? "bg-gold text-obsidian" : "border border-white/15 bg-transparent text-white/75 hover:border-gold/50 hover:text-white"}`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Featured horizontal card */}
        {featured && (
          <article className="mt-10 grid overflow-hidden rounded-[30px] border border-border bg-charcoal lg:grid-cols-2">
            <div className="relative min-h-[320px] lg:min-h-[460px]">
              <Image src={(featured.images && featured.images[0]) || featured.image} alt={featured.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full bg-crimson px-3 py-1 font-semibold uppercase tracking-[0.14em] text-white">{labelFor[featured.category] ?? "Update"}</span>
                <span className="text-white/55">{formatDate(featured.date)}</span>
              </div>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Featured story</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                <Link href={`/news/${featured.slug}`} className="transition hover:text-gold">{featured.title}</Link>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">{featured.excerpt}</p>
              <Link href={`/news/${featured.slug}`} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-[#f3d06a]">
                Read full story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        )}

        {/* 2-col grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:gap-8">
          {rest.map((item) => {
            const images = item.images && item.images.length ? item.images : [item.image];
            return (
              <article key={item.slug} className="overflow-hidden rounded-[28px] border border-border bg-[#141312] transition hover:border-white/15">
                <CardCarousel images={images} title={item.title} />
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full bg-crimson px-3 py-1 font-semibold uppercase tracking-[0.14em] text-white">{labelFor[item.category] ?? "Update"}</span>
                    <span className="text-white/50">{formatDate(item.date)}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-[2rem]">
                    <Link href={`/news/${item.slug}`} className="transition hover:text-gold">{item.title}</Link>
                  </h3>
                  <p className="mt-4 line-clamp-3 text-[15px] leading-8 text-white/64">{item.excerpt}</p>
                  <Link href={`/news/${item.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-[#f3d06a]">
                    Read more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {items.length === 0 && <p className="mt-10 text-white/60">No stories in this category yet.</p>}
      </div>
    </section>
  );
}
