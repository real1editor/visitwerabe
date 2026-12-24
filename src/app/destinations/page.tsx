import type { Metadata } from "next";
import { DestinationsExplorer } from "@/components/destinations/DestinationsExplorer";
import { SilteZoneMap } from "@/components/destinations/SilteZoneMap";

export const metadata: Metadata = {
  title: "Destinations | Visit Werabe",
  description: "Explore Werabe, the Silte highlands, lakes, waterfalls and heritage sites across Silte Zone.",
};

export default function DestinationsPage() {
  return (
    <>
      <section className="border-b border-border bg-obsidian py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-8 bg-gold/70" /> Explore Silte Zone
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">Destinations</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/65">
            From the historic mosques and markets of Werabe to lakes, waterfalls, caves, and highland viewpoints—the Silt&apos;e Zone is a journey of culture and nature.
          </p>
        </div>
      </section>
      <SilteZoneMap />
      <DestinationsExplorer />
    </>
  );
}