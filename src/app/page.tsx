import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickCards } from "@/components/home/QuickCards";
import { LiveTicker } from "@/components/home/LiveTicker";
import { NewsHub } from "@/components/home/NewsHub";
import { PhotoFilmstrip } from "@/components/home/PhotoFilmstrip";
import { BentoDestinations } from "@/components/home/BentoDestinations";
import { FestivalSpotlight } from "@/components/home/FestivalSpotlight";
import { DigitalExhibition } from "@/components/home/DigitalExhibition";
import { HeritageAccordion } from "@/components/home/HeritageAccordion";
import { TryOnPreview } from "@/components/home/TryOnPreview";
import { SectionHeader } from "@/components/ui";
import { NewsletterForm } from "@/components/NewsletterForm";

const site = "https://visitwerabe.vercel.app";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site}/#website`,
      url: site,
      name: "Visit Werabe",
      description: "Tourism, culture, destinations, hotels, news and travel planning for Worabe and Silte Zone, Central Ethiopia.",
      inLanguage: ["en", "am", "stv", "ar", "fr"],
    },
    {
      "@type": "TouristDestination",
      "@id": `${site}/#destination`,
      name: "Worabe and Silte Zone",
      description: "Highland landscapes, living Silte heritage, festivals, hotels and hospitality in Central Ethiopia Regional State.",
      url: site,
      image: `${site}/images/worabe-skyline.svg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Worabe",
        addressRegion: "Silte Zone, Central Ethiopia Regional State",
        addressCountry: "ET",
      },
      touristType: ["Cultural tourism", "Nature tourism", "Heritage tourism"],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HeroSection />
      <QuickCards />
      <div className="mt-16" />
      <LiveTicker />
      <NewsHub />
      <PhotoFilmstrip />
      <BentoDestinations />
      <FestivalSpotlight />
      <DigitalExhibition />
      <section className="wrap py-20">
        <SectionHeader eyebrow="Heritage" title="Silte heritage & historical leaders" description="Trade routes, faith, craft and community memory across the zone." />
        <HeritageAccordion />
      </section>
      <TryOnPreview />
      <section className="bg-charcoal py-16 text-white">
        <div className="wrap grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">Practical arrival</p>
            <h2 className="mt-3 text-3xl font-semibold">Worabe is closer than you think.</h2>
            <p className="mt-3 text-sm leading-7 text-white/70">About 172 km south of Addis Ababa via Butajira, Worabe is a natural stop between the central plateau and southern Ethiopia.</p>
            <Link href="/plan" className="mt-5 inline-flex rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian">Plan your route →</Link>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Get festival alerts by email</h3>
            <p className="mt-2 text-sm text-white/60">No account needed. We only send occasional Werabe news and event reminders.</p>
            <div className="mt-4"><NewsletterForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
