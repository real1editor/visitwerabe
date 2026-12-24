import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, MapPin, Clock, Mountain } from "lucide-react";
import { destinations, getDestination } from "@/data/destinations";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = getDestination(params.slug);
  if (!item) return {};
  return { title: `${item.name} | Visit Werabe`, description: item.summary };
}

export default function DestinationDetail({ params }: { params: { slug: string } }) {
  const item = getDestination(params.slug);
  if (!item) notFound();
  const related = destinations.filter((d) => d.slug !== item.slug).slice(0, 3);

  return (
    <main className="bg-obsidian text-white">
      <div className="relative min-h-[60vh] overflow-hidden">
        <Image src={item.image} alt={item.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/15" />
        <div className="relative mx-auto flex min-h-[60vh] w-full max-w-[1680px] flex-col justify-end px-4 pb-14 pt-28 sm:px-6 lg:px-8">
          <Link href="/destinations" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/75 hover:text-gold"><ArrowLeft className="h-4 w-4" /> All destinations</Link>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">{item.category}{item.locality ? ` • ${item.locality}` : ""}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-7xl">{item.name}</h1>
          <p className="mt-3 font-ethiopic text-2xl text-gold/90">{item.nameAm}</p>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">{item.tagline}</p>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1680px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8">
          <p className="text-xl leading-9 text-white/85">{item.summary}</p>
          <div className="mt-8 space-y-6 text-[17px] leading-9 text-white/70">
            {item.description.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-white">Highlights</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {item.highlights.map((h) => <span key={h} className="rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-2 text-sm text-gold/95">{h}</span>)}
            </div>
          </div>

          {item.gallery && item.gallery.length > 0 && (
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {item.gallery.map((src, i) => (
                <div key={src + i} className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-border">
                  <Image src={src} alt={`${item.name} view ${i + 1}`} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-[24px] border border-border bg-charcoal p-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Visitor info</h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><div><dt className="text-white/45">Distance from Werabe</dt><dd className="mt-1 text-white/85">{item.distance}</dd></div></div>
              {item.elevation && <div className="flex gap-3"><Mountain className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><div><dt className="text-white/45">Elevation</dt><dd className="mt-1 text-white/85">{item.elevation}</dd></div></div>}
              <div className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><div><dt className="text-white/45">Best time to visit</dt><dd className="mt-1 text-white/85">{item.bestTime}</dd></div></div>
            </dl>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-crimson px-5 py-3 text-sm font-semibold text-white hover:bg-[#c81f1f]">
              Open in Google Maps
            </a>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-border">
            <iframe title={`Map of ${item.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(item.mapQuery)}&z=12&output=embed`} className="h-[300px] w-full" loading="lazy" />
          </div>
        </aside>
      </div>

      <div className="border-t border-border bg-[#0D0C0B] py-16">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-white">More places to explore</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/destinations/${r.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-border">
                  <Image src={r.image} alt={r.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <p className="mt-4 font-display text-xl font-semibold text-white group-hover:text-gold">{r.name}</p>
                <p className="mt-1 text-sm text-white/55">{r.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}