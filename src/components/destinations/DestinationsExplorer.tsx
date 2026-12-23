"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { destinations, destinationFilters } from "@/data/destinations";
import type { DestinationCategory } from "@/data/types";

export function DestinationsExplorer() {
  const [filter, setFilter] = useState<"all" | DestinationCategory>("all");
  const visible = filter === "all" ? destinations : destinations.filter((item) => item.category === filter);

  return (
    <div className="wrap py-16">
      <div className="flex flex-wrap gap-2">
        {destinationFilters.map((item) => (
          <button key={item.id} type="button" onClick={() => setFilter(item.id)} aria-pressed={filter === item.id} className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${filter === item.id ? "border-gold bg-gold text-obsidian" : "border-white/15 bg-white/5 text-white/70 hover:border-gold/50"}`}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6">
        {visible.map((item, index) => (
          <Link key={item.slug} href={`/destinations/${item.slug}`} className={`group grid overflow-hidden rounded-3xl border border-white/10 bg-charcoal lg:grid-cols-2 ${index % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
            <div className="relative min-h-[300px] overflow-hidden">
              <Image src={item.image} alt={item.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold">{item.category}</p>
              <h2 className="mt-2 text-2xl font-semibold md:text-4xl">{item.name}</h2>
              <p className="mt-1 text-sm text-white/50">{item.nameAm}</p>
              <p className="mt-4 text-sm leading-7 text-white/70">{item.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-[10px] text-white/50">
                <span className="rounded-full border border-white/10 px-2 py-1">{item.distance}</span>
                <span className="rounded-full border border-white/10 px-2 py-1">Best: {item.bestTime}</span>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">Explore more <ArrowUpRight className="h-4 w-4" /></span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
