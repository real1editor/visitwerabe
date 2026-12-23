import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { destinations } from "@/data/destinations";
import { SectionHeader } from "@/components/ui";

export function BentoDestinations() {
  const picks = ["worabe-city-center", "hulbareg-highlands", "hare-sheitan-lake", "silte-cultural-museum", "alicho-wuriro-ridges"]
    .map((slug) => destinations.find((item) => item.slug === slug))
    .filter(Boolean);
  const spans = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-6", "md:col-span-6"];

  return (
    <section className="wrap py-20">
      <SectionHeader eyebrow="Destinations" title="Places worth the journey" description="From the streets of Worabe to highland ridges, wetlands and living heritage." />
      <div className="mt-10 grid auto-rows-[220px] gap-4 md:grid-cols-12">
        {picks.map((item, index) => item ? (
          <Link key={item.slug} href={`/destinations/${item.slug}`} className={`group relative overflow-hidden rounded-3xl ${spans[index]}`}>
            <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{item.category}</p>
                <h3 className="mt-1 text-xl font-semibold">{item.name}</h3>
                <p className="mt-1 text-xs text-white/60">{item.tagline}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-gold" />
            </div>
          </Link>
        ) : null)}
      </div>
    </section>
  );
}
