import type { Metadata } from "next";
import { HotelDirectory } from "@/components/hotels/HotelDirectory";

export const metadata: Metadata = {
  title: "Hotels & Stays | Visit Werabe",
  description: "Find hotels, lodges and guesthouses in Werabe and across Silte Zone.",
};

export default function HotelsPage() {
  return (
    <>
      <section className="border-b border-border bg-obsidian py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-8 bg-gold/70" /> Stay in Werabe
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">Hotels &amp; stays</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/65">
            From central city hotels to quiet lodges and future resorts, Werabe offers a welcoming base for exploring the Silt&apos;e Zone. Confirm availability and rates directly with each property.
          </p>
        </div>
      </section>
      <HotelDirectory />
    </>
  );
}
