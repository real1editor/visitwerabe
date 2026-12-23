import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FeaturedVideos } from "@/components/gallery/FeaturedVideos";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of Worabe, Silte culture, highland landscapes, people and craft.",
  alternates: { canonical: "https://visitwerabe.vercel.app/gallery" },
  openGraph: { url: "https://visitwerabe.vercel.app/gallery", title: "Gallery | Visit Werabe", description: "Stories in every frame from Worabe and Silte Zone.", type: "website" },
  twitter: { card: "summary_large_image", title: "Gallery | Visit Werabe", description: "See Worabe, its people, craft and highland landscapes." },
};

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="Gallery" title="Stories in every frame" description="Worabe streets, Silte celebrations, highland landscapes and the people who make the zone." />
        </div>
      </section>
      <FeaturedVideos />
      <GalleryGrid />
    </>
  );
}
