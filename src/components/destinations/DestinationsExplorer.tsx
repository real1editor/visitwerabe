"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { destinations, destinationFilters, townAdministrations } from "@/data/destinations";
import type { DestinationCategory } from "@/data/types";

export function DestinationsExplorer() {
  const [filter, setFilter] = useState<"all" | DestinationCategory>("all");
  const visible = useMemo(() => (filter === "all" ? destinations : destinations.filter((d) => d.category === filter)), [filter]);

  const filters = [{ id: "all" as const, label: "All destinations" }, ...destinationFilters.filter((f) => f.id !== "all")];

  return (
    <section className="bg-obsidian py-14 text-white sm:py-16">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id as "all" | DestinationCategory)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${active ? "bg-gold text-obsidian" : "border border-white/15 text-white/75 hover:border-gold/50 hover:text-white"}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2">
          {visible.map((item) => (
            <Link key={item.slug} href={`/destinations/${item.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-border bg-charcoal">
                <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition group-hover:bg-gold group-hover:text-obsidian">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>
              <div className="px-1 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">{item.category}</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white transition group-hover:text-gold sm:text-3xl">{item.name}</h2>
                <p className="mt-2 text-sm leading-7 text-white/60">{item.tagline || item.summary}</p>
                <p className="mt-3 text-xs text-white/40">{item.distance}{item.elevation ? ` • ${item.elevation}` : ""}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-24 border-t border-border pt-14">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
            <span className="h-px w-8 bg-gold/70" /> Towns &amp; Administrative Centers
          </p>
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">The towns of Silt&apos;e Zone</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/65">
            Five town administrations anchor commerce, culture, and services across the zone—each with its own character and connection to Werabe.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {townAdministrations.map((town) => (
              <article key={town.slug} className="overflow-hidden rounded-[26px] border border-border bg-[#141312]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={town.image} alt={town.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">{town.role}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">{town.name}</h3>
                      <p className="mt-1 font-ethiopic text-sm text-gold/85">{town.nameAm}</p>
                    </div>
                    <div className="rounded-full border border-white/10 p-2 text-white/50"><MapPin className="h-4 w-4" /></div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/64">{town.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/45">
                    <span>{town.distanceFromWerabe}</span>
                    <span>{town.elevation}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {town.highlights.slice(0, 3).map((h) => (
                      <span key={h} className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-white/60">{h}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}