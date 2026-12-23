import type { Metadata } from "next";
import Link from "next/link";
import { NewsExplorer } from "@/components/news/NewsExplorer";
import { FeaturedStory } from "@/components/news/FeaturedStory";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Official news, cultural milestones and tourism updates from Worabe and Silte Zone.",
  alternates: { canonical: "https://visitwerabe.vercel.app/news" },
  openGraph: { url: "https://visitwerabe.vercel.app/news", title: "News & Updates | Visit Werabe", description: "Announcements, culture, tourism and infrastructure updates.", type: "website" },
  twitter: { card: "summary_large_image", title: "News & Updates | Visit Werabe", description: "Follow updates from Worabe and Silte Zone." },
};

export default function NewsPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="Newsroom" title="News & updates from Silte Zone" description="Follow announcements, cultural celebrations, tourism projects and regional development." />
          <p className="mt-4 text-xs text-white/60">
            Editorial demo: <Link href="/admin/news" className="text-gold underline decoration-gold/40 underline-offset-4 hover:text-yellow-300">open the local publisher</Link>. Nothing is published to the live site.
          </p>
        </div>
      </section>
      <FeaturedStory />
      <NewsExplorer />
    </>
  );
}
