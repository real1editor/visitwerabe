import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FeaturedVideos } from "@/components/gallery/FeaturedVideos";

export const metadata: Metadata = {
  title: "Gallery | Visit Werabe",
  description: "Photos of Werabe, Silte culture, highland landscapes, people and craft.",
};

export default function GalleryPage() {
  return (
    <main className="bg-obsidian text-white">
      <section className="border-b border-border bg-obsidian py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-8 bg-gold/70" /> Visual stories
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">Gallery</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/65">
            People, places, food, faith, and landscapes—moments from Werabe and the Silt&apos;e Zone.
          </p>
        </div>
      </section>
      <FeaturedVideos />
      <GalleryGrid />
    </main>
  );
}