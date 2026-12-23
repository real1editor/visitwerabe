import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { destinations, getDestination } from "@/data/destinations";

export function generateStaticParams() {
  return destinations.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = getDestination(params.slug);
  if (!item) return {};
  const url = `https://visitwerabe.vercel.app/destinations/${item.slug}`;
  return {
    title: item.name,
    description: item.summary,
    alternates: { canonical: url },
    openGraph: { url, title: `${item.name} | Visit Werabe`, description: item.summary, images: [{ url: item.image }], type: "article" },
    twitter: { card: "summary_large_image", title: `${item.name} | Visit Werabe`, description: item.summary, images: [item.image] },
  };
}

export default function DestinationPage({ params }: { params: { slug: string } }) {
  const item = getDestination(params.slug);
  if (!item) notFound();
  return (
    <article>
      <div className="relative min-h-[55svh] overflow-hidden">
        <Image src={item.image} alt={item.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
        <div className="wrap relative flex min-h-[55svh] flex-col justify-end pb-10 pt-24 text-white">
          <Link href="/destinations" className="mb-4 text-xs text-white/70">← All destinations</Link>
          <p className="text-xs uppercase tracking-[0.25em] text-gold">{item.category}</p>
          <h1 className="mt-2 text-4xl font-semibold md:text-6xl">{item.name}</h1>
          <p className="mt-1 text-lg text-white/60">{item.nameAm}</p>
        </div>
      </div>
      <div className="wrap grid gap-10 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold">About this place</h2>
          <div className="prose-werabe mt-4">{item.description.map((p) => <p key={p}>{p}</p>)}</div>
          <h2 className="mt-8 text-2xl font-semibold">Highlights</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {item.highlights.map((h) => <li key={h} className="rounded-xl border border-white/10 bg-charcoal p-3 text-sm">{h}</li>)}
          </ul>
          <h2 className="mt-8 text-2xl font-semibold">Gallery</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {item.gallery.map((src) => <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={src} alt={`${item.name} — visitor view in Silte Zone`} fill sizes="50vw" className="object-cover" /></div>)}
          </div>
        </div>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-charcoal p-5 text-sm">
            <h2 className="text-lg font-semibold">Visiting</h2>
            <p className="muted mt-3">Distance: {item.distance}</p>
            {item.elevation ? <p className="muted mt-1">Elevation: {item.elevation}</p> : null}
            <p className="muted mt-1">Best time: {item.bestTime}</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe title={`Map of ${item.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(item.mapQuery)}&output=embed`} className="h-72 w-full" loading="lazy" />
          </div>
        </aside>
      </div>
    </article>
  );
}
