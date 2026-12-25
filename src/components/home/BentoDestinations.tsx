import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const cards = [
  {
    slug: "haji-aliye-mosque",
    name: "Haji Aliye Mosque & Werabe",
    label: "Heritage",
    image: "/images/worabe-skyline.svg",
    className: "md:col-span-5 md:row-span-2 min-h-[420px] md:min-h-[700px]",
  },
  {
    slug: "hare-sheitan-lake",
    name: "Lake Hare Sheitan",
    label: "Nature",
    image: "/images/silte-lake.svg",
    className: "md:col-span-4 min-h-[300px] md:min-h-[340px]",
  },
  {
    slug: "abrano-waterfall",
    name: "Abrano Waterfall",
    label: "Waterfall",
    image: "/images/abrano-waterfall.svg",
    className: "md:col-span-3 min-h-[300px] md:min-h-[340px]",
  },
  {
    slug: "gobe-gafat-viewpoints",
    name: "Werabe Skyline & Highlands",
    label: "Viewpoints",
    image: "/images/worabe-city.svg",
    className: "md:col-span-7 min-h-[320px] md:min-h-[340px]",
  },
];

export function BentoDestinations() {
  return (
    <section className="bg-obsidian py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              <span className="h-px w-8 bg-gold/70" /> Destinations
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              Places worth the journey
            </h2>
            <p className="mt-5 text-base leading-8 text-white/65">
              From sacred landmarks and bustling markets to quiet lakes and highland waterfalls, discover the Silte Zone one place at a time.
            </p>
          </div>
          <Link href="/destinations" className="inline-flex items-center gap-2 self-start rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:border-gold hover:text-gold">
            See all destinations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-12 md:grid-rows-2">
          {cards.map((item) => (
            <Link key={item.slug + item.name} href={`/destinations/${item.slug}`} className={`group relative overflow-hidden rounded-[28px] border border-border ${item.className}`}>
              <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">{item.label}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">{item.name}</h3>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition group-hover:border-gold group-hover:text-gold">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
