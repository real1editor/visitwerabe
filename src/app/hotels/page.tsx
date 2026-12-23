import type { Metadata } from "next";
import { HotelDirectory } from "@/components/hotels/HotelDirectory";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Hotels & Stays",
  description: "Find hotels, lodges and guesthouses in Worabe and across Silte Zone.",
  alternates: { canonical: "https://visitwerabe.vercel.app/hotels" },
  openGraph: { url: "https://visitwerabe.vercel.app/hotels", title: "Hotels & Stays | Visit Werabe", description: "Town hotels, lodges and guesthouses in Worabe.", type: "website" },
  twitter: { card: "summary_large_image", title: "Hotels & Stays | Visit Werabe", description: "Find a place to stay in Worabe and Silte Zone." },
};

export default function HotelsPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="Where to stay" title="Hotels & stays in Worabe" description="Town hotels, highland lodges and simple guesthouses. Contact each property directly to confirm rooms and rates." />
        </div>
      </section>
      <HotelDirectory />
    </>
  );
}
