import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const videos = [
  {
    title: "Silt'e Traditional Dance & Celebration",
    desc: "Experience the rhythm, color, and communal joy of Silt'e cultural performances.",
    embed: "https://www.youtube.com/embed/1La4QzGeaaQ",
    tag: "Culture",
  },
  {
    title: "Werabe City Highlights",
    desc: "A look at the streets, markets, and everyday life of the Silte Zone capital.",
    embed: "https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1",
    tag: "City",
  },
  {
    title: "Central Ethiopia Landscapes",
    desc: "Highlands, lakes, and green horizons across the region surrounding Werabe.",
    embed: "https://www.youtube.com/embed/Scxs7L0vhZ4?rel=0&modestbranding=1",
    tag: "Landscape",
  },
];

export function VideoShowcase() {
  return (
    <section className="bg-obsidian py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              <span className="h-px w-8 bg-gold/70" /> Watch &amp; feel
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              Stories in motion.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/65">
              Dance, city life, and landscapes—see Werabe and the Silt&apos;e Zone before you arrive.
            </p>
          </div>
          <Link href="/gallery" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-gold hover:text-gold">
            Explore the gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-border bg-charcoal">
              <div className="relative aspect-video bg-black">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={videos[0].embed}
                  title={videos[0].title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{videos[0].tag}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{videos[0].title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/62">{videos[0].desc}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:col-span-5">
            {videos.slice(1).map((v) => (
              <div key={v.title} className="overflow-hidden rounded-[24px] border border-border bg-charcoal">
                <div className="relative aspect-video bg-black">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={v.embed}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{v.tag}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">{v.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-white/35">Videos are embedded from YouTube. Replace embed IDs with official Visit Werabe media when available.</p>
      </div>
    </section>
  );
}
