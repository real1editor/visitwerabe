import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { news, getNews } from "@/data/news";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = getNews(params.slug);
  if (!item) return {};
  return { title: `${item.title} | Visit Werabe`, description: item.excerpt };
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const item = getNews(params.slug);
  if (!item) notFound();
  const related = news.filter((n) => n.slug !== item.slug).slice(0, 3);
  const images = item.images && item.images.length ? item.images : [item.image];

  return (
    <article className="bg-obsidian text-white">
      <div className="relative min-h-[56vh] overflow-hidden">
        <Image src={images[0]} alt={item.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/15" />
        <div className="relative mx-auto flex min-h-[56vh] w-full max-w-[1200px] flex-col justify-end px-4 pb-14 pt-28 sm:px-6 lg:px-8">
          <Link href="/news" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/75 hover:text-gold"><ArrowLeft className="h-4 w-4" /> Back to news</Link>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full bg-crimson px-3 py-1 font-semibold uppercase tracking-[0.14em]"><Tag className="h-3.5 w-3.5" />{item.category}</span>
            <span className="inline-flex items-center gap-2 text-white/75"><Calendar className="h-3.5 w-3.5 text-gold" />{item.date}</span>
            <span className="text-gold/85">{item.ethiopianDate}</span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">{item.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">{item.excerpt}</p>
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8">
          <div className="space-y-6 text-[17px] leading-9 text-white/75">
            {item.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {images.length > 1 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {images.slice(1).map((src, i) => (
                <div key={src + i} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                  <Image src={src} alt={`${item.title} image ${i + 2}`} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
          <div className="mt-10 border-t border-border pt-6 text-sm text-white/55">
            <span className="text-gold">Source:</span> {item.author}
          </div>
        </div>
        <aside className="lg:col-span-4">
          <div className="rounded-[24px] border border-border bg-charcoal p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">More stories</p>
            <div className="mt-5 space-y-5">
              {related.map((r) => (
                <Link key={r.slug} href={`/news/${r.slug}`} className="group block border-b border-border/70 pb-5 last:border-0 last:pb-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">{r.category}</p>
                  <p className="mt-2 font-display text-lg font-semibold leading-snug text-white transition group-hover:text-gold">{r.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
