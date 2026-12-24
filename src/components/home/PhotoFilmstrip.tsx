"use client";

import Image from "next/image";

const frames = [
  { src: "/images/enset-hospitality.svg", label: "Buna & hospitality" },
  { src: "/images/worabe-city.svg", label: "Werabe city life" },
  { src: "/images/silte-lake.svg", label: "Lake landscapes" },
  { src: "/images/abrano-waterfall.svg", label: "Abrano waterfall" },
  { src: "/images/worabe-skyline.svg", label: "Werabe skyline" },
  { src: "/images/enset-hospitality.svg", label: "Silt'e traditions" },
  { src: "/images/worabe-city.svg", label: "Saturday market" },
  { src: "/images/silte-lake.svg", label: "Highland horizons" },
];

export function PhotoFilmstrip() {
  const strip = [...frames, ...frames];
  return (
    <section className="bg-[#0D0C0B] py-4" aria-label="Photo filmstrip">
      <div className="overflow-hidden border-y border-border/70">
        <div className="flex w-max gap-3 py-4 animate-marquee hover:[animation-play-state:paused]">
          {strip.map((item, index) => (
            <figure key={`${item.label}-${index}`} className="group relative h-44 w-72 shrink-0 overflow-hidden rounded-xl bg-[#1a1918] sm:h-52 sm:w-80">
              <Image src={item.src} alt={item.label} fill sizes="320px" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/85">{item.label}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
