import Image from "next/image";
import type { Metadata } from "next";
import { cultureTopics } from "@/data/culture";
import { HeritageAccordion } from "@/components/home/HeritageAccordion";
import { CulinaryShowcase } from "@/components/culture/CulinaryShowcase";
import { DigitalExhibition } from "@/components/home/DigitalExhibition";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Culture & Heritage",
  description: "Explore the Silte language, architecture, textiles, music, food and historical heritage of Worabe and Silte Zone.",
  alternates: { canonical: "https://visitwerabe.vercel.app/culture" },
  openGraph: { url: "https://visitwerabe.vercel.app/culture", title: "Culture & Heritage | Visit Werabe", description: "Living Silte language, craft, faith and highland hospitality.", type: "website" },
  twitter: { card: "summary_large_image", title: "Culture & Heritage | Visit Werabe", description: "Discover the living heritage of the Silte highlands." },
};

export default function CulturePage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="Living heritage" title="Culture of the Silte highlands" description="Language, architecture, weaving, music, food and the community memory that shape Worabe." />
        </div>
      </section>
      <div className="wrap grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-3">
        {cultureTopics.map((topic) => (
          <article key={topic.id} className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
            <div className="relative aspect-[4/3]">
              <Image src={topic.image} alt={topic.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-semibold">{topic.title}</h2>
              <p className="mt-2 text-sm font-medium text-gold">{topic.intro}</p>
              {topic.body.map((paragraph) => <p key={paragraph} className="muted mt-2 text-sm leading-6">{paragraph}</p>)}
            </div>
          </article>
        ))}
      </div>
      <DigitalExhibition />
      <CulinaryShowcase />
      <section className="wrap pb-16">
        <SectionHeader eyebrow="History" title="Silte heritage & historical leaders" description="Key eras, community leadership and the living memory of the Silte people." />
        <HeritageAccordion />
      </section>
    </>
  );
}
