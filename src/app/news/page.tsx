import type { Metadata } from "next";
import { NewsExplorer } from "@/components/news/NewsExplorer";
import { LiveTicker } from "@/components/home/LiveTicker";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Official news, cultural milestones and tourism updates from Werabe and Silte Zone.",
  alternates: { canonical: "https://visitwerabe.vercel.app/news" },
};

export default function NewsPage() {
  return (
    <>
      <section className="border-b border-border bg-obsidian py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-8 bg-gold/70" />
            Silt&apos;e Zone Administration &bull; Official Feed
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            News &amp; updates from Werabe
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/65">
            Official announcements, tourism developments, culture, and community milestones from Werabe and the wider Silt&apos;e Zone.
          </p>
        </div>
      </section>
      <LiveTicker />
      <NewsExplorer />
    </>
  );
}
