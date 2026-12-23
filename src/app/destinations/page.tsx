import type { Metadata } from "next";
import { DestinationsExplorer } from "@/components/destinations/DestinationsExplorer";
import { SilteZoneMap } from "@/components/destinations/SilteZoneMap";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore Worabe, the Silte highlands, lakes, wetlands and heritage sites across Silte Zone.",
  alternates: { canonical: "https://visitwerabe.vercel.app/destinations" },
  openGraph: { url: "https://visitwerabe.vercel.app/destinations", title: "Destinations | Visit Werabe", description: "Highlands, lakes, wetlands and heritage across Silte Zone.", type: "website" },
  twitter: { card: "summary_large_image", title: "Destinations | Visit Werabe", description: "Explore the landscapes and heritage of Silte Zone." },
};

export default function DestinationsPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="Explore" title="Destinations across Silte Zone" description="City streets, highland ridges, wetlands, waterfalls, mosques and museums — all within reach of Worabe." />
        </div>
      </section>
      <SilteZoneMap />
      <DestinationsExplorer />
    </>
  );
}
