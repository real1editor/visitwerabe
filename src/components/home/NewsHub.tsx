"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { news } from "@/data/news";
import { categoryLabel } from "@/data/news";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function NewsHub() {
  const stories = useMemo(() => [...news].slice(0, 7), []);
  const [index, setIndex] = useState(0);
  const featured = stories[index] ?? stories[0];
  const featuredImages = (featured.images && featured.images.length > 0 ? featured.images : [featured.image]).slice(0, 6);
  const [imgIndex, setImgIndex] = useState(0);
  const side = stories.filter((s) => s.slug !== featured.slug).slice(0, 3);
  const carousel = stories.slice(0, 4);

  const go = (dir: number) => {
    setIndex((i) => {
      const next = (i + dir + stories.length) % stories.length;
      return next;
    });
    setImgIndex(0);
  };

  const currentImg = featuredImages[Math.min(imgIndex, featuredImages.length - 1)];

  return (
    <section className="bg-obsidian py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              <span className="h-px w-8 bg-gold/70" />
              Silt&apos;e Zone Administration &bull; Updates
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              Latest news &amp; announcements
            </h2>
          </div>
          <div className="flex items-center gap-4 self-start lg:self-auto">
            <div className="flex items-center gap-3 text-sm text-white/60">
              <button type="button" aria-label="Previous story" onClick={() => go(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-gold hover:text-gold">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[3rem] text-center font-medium tabular-nums">
                <span className="text-white">{index + 1}</span>/{stories.length}
              </span>
              <button type="button" aria-label="Next story" onClick={() => go(1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-gold hover:text-gold">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <Link href="/news" className="hidden rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-gold hover:text-gold sm:inline-flex">
              See all news &amp; updates <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Featured 60% */}
          <div className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-[28px] border border-border bg-charcoal">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={currentImg} alt={featured.title} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover transition duration-700 group-hover:scale-[1.02]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                <div className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
                  {Math.min(imgIndex + 1, featuredImages.length)}/{featuredImages.length}
                </div>
                <div className="absolute right-4 top-4 flex gap-2">
                  <button type="button" aria-label="Previous image" onClick={() => setImgIndex((i) => (i - 1 + featuredImages.length) % featuredImages.length)} className="grid h-10 w-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button type="button" aria-label="Next image" onClick={() => setImgIndex((i) => (i + 1) % featuredImages.length)} className="grid h-10 w-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full bg-crimson px-3 py-1 font-semibold uppercase tracking-[0.14em] text-white">
                    {categoryLabel(featured.category)}
                  </span>
                  <span className="text-white/55">{formatDate(featured.date)}</span>
                </div>
                <Link href={`/news/${featured.slug}`} className="mt-5 block">
                  <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white transition hover:text-gold sm:text-4xl">
                    {featured.title}
                  </h3>
                </Link>
                <p className="mt-4 max-w-3xl text-base leading-8 text-white/68">{featured.excerpt}</p>
                <Link href={`/news/${featured.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-[#f3d06a]">
                  Read full story <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 40% */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {side.map((item) => (
              <Link key={item.slug} href={`/news/${item.slug}`} className="group grid grid-cols-[112px_1fr] gap-4 rounded-2xl border border-transparent p-2 transition hover:border-border hover:bg-white/[0.02] sm:grid-cols-[132px_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#1a1918]">
                  <Image src={item.image} alt={item.title} fill sizes="132px" className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="min-w-0 py-1">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold/90">
                    <span>{categoryLabel(item.category)}</span>
                    <span className="text-white/25">•</span>
                    <span className="text-white/45">{formatDate(item.date)}</span>
                  </div>
                  <h4 className="mt-2 line-clamp-2 font-display text-xl font-semibold leading-snug text-white transition group-hover:text-gold">
                    {item.title}
                  </h4>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/55">{item.excerpt}</p>
                </div>
              </Link>
            ))}

            <div className="mt-auto rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/[0.08] to-transparent p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">From the newsroom</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">News &amp; updates from Werabe</h3>
              <p className="mt-2 text-sm leading-7 text-white/62">Official announcements, cultural milestones, and travel stories from across the Silt&apos;e Zone.</p>
              <Link href="/news" className="mt-5 inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c81f1f]">
                See all news &amp; updates <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom 4-card carousel */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {carousel.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => { setIndex(stories.findIndex((s) => s.slug === item.slug)); setImgIndex(0); }}
              className={`group overflow-hidden rounded-2xl border text-left transition ${featured.slug === item.slug ? "border-gold/50 bg-white/[0.04]" : "border-border bg-[#121110] hover:border-white/20"}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 1280px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-white">{i + 1}/{carousel.length}</div>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold/85">{categoryLabel(item.category)}</p>
                <p className="mt-2 line-clamp-2 text-sm font-semibold leading-6 text-white/90">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
