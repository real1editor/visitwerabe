import { HeroSection } from "@/components/home/HeroSection";
import { LiveTicker } from "@/components/home/LiveTicker";
import { NewsHub } from "@/components/home/NewsHub";
import { StayConnectedBanner } from "@/components/home/StayConnectedBanner";
import { LaunchSpotlight } from "@/components/home/LaunchSpotlight";
import { PhotoFilmstrip } from "@/components/home/PhotoFilmstrip";
import { FestivalSpotlight } from "@/components/home/FestivalSpotlight";
import { VideoShowcase } from "@/components/home/VideoShowcase";
import { BentoDestinations } from "@/components/home/BentoDestinations";
import { HeritageMosaic } from "@/components/home/HeritageMosaic";
import { HospitalityShowcase } from "@/components/home/HospitalityShowcase";
import { PreFooterCTA } from "@/components/home/PreFooterCTA";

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
      inLanguage: ["en", "am", "stv", "ar", "om"],
    },
    {
      "@type": "TouristDestination",
      "@id": `${site}/#destination`,
      name: "Werabe and Silte Zone",
      description: "Highland landscapes, living Silte heritage, festivals, hotels and hospitality in Central Ethiopia Regional State.",
      url: site,
      image: `${site}/images/worabe-skyline.svg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Werabe",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      {/* 1. Full-Bleed Rotating Hero */}
      <HeroSection />

      {/* 2. Live Updates Ticker */}
      <LiveTicker />

      {/* 3. Split News & Announcements Hub */}
      <NewsHub />

      {/* 4. Stay Connected Email Banner */}
      <StayConnectedBanner />

      {/* 5. Launch Milestone Spotlight */}
      <LaunchSpotlight />

      {/* 6. Horizontal Photo Filmstrip */}
      <PhotoFilmstrip />

      {/* 7. Centered Festival & Cultural Heritage Spotlight */}
      <FestivalSpotlight />

      {/* 8. Embedded Video Showcase */}
      <VideoShowcase />

      {/* 9. Asymmetric Destinations Grid */}
      <BentoDestinations />

      {/* 10. 3-Column Heritage Mosaic */}
      <HeritageMosaic />

      {/* 11. Split Hospitality Showcase */}
      <HospitalityShowcase />

      {/* 12. Pre-Footer CTA Banner */}
      <PreFooterCTA />
    </>
  );
}
