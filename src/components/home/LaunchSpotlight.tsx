"use client";

import Image from "next/image";
import Link from "next/link";

export function LaunchSpotlight() {
  return (
    <section className="bg-obsidian py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="text-gold">▲</span> A moment to remember
          </p>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            Welcome to Visit Werabe <span className="text-white/40">—</span> Launching Silt&apos;e Zone&apos;s Digital Gateway!
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/65 sm:text-lg">
            A new chapter for tourism in Central Ethiopia. Discover the culture, landscapes, and hospitality of Werabe and the wider Silt&apos;e Zone—brought together in one beautiful place.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-border md:col-span-2 md:min-h-[480px]">
            <Image src="/images/worabe-city.svg" alt="Werabe city and community gathering" fill sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 rounded-full bg-black/40 px-4 py-2 text-xs font-medium tracking-wide text-white backdrop-blur">
              Werabe, Central Ethiopia
            </div>
          </div>
          <div className="relative min-h-[260px] overflow-hidden rounded-[28px] border border-border">
            <Image src="/images/enset-hospitality.svg" alt="Silt'e cultural hospitality and food" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <p className="absolute bottom-5 left-5 font-display text-xl font-semibold text-white">Culture &amp; hospitality</p>
          </div>
          <div className="relative min-h-[260px] overflow-hidden rounded-[28px] border border-border">
            <Image src="/images/silte-lake.svg" alt="Silte Zone landscapes" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <p className="absolute bottom-5 left-5 font-display text-xl font-semibold text-white">Landscapes of Silt&apos;e</p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-[#f3d06a]">
            Learn about the vision <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
