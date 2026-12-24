"use client";

import { townAdministrations, woredas } from "@/data/destinations";
import { MapPin } from "lucide-react";

export function SilteZoneMap() {
  return (
    <section className="bg-[#0D0C0B] py-14 text-white sm:py-16">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Silt&apos;e Zone administrative map</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">10 woredas. 5 town administrations. One welcoming zone.</h2>
            <p className="mt-4 text-base leading-8 text-white/65">
              Werabe sits at the heart of the Silt&apos;e Zone in Central Ethiopia Regional State. Use this map for orientation, then confirm local routes before travel.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {townAdministrations.map((t) => (
                <span key={t.slug} className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold/[0.06] px-3 py-1.5 text-[11px] text-gold">
                  <MapPin className="h-3 w-3" /> {t.name}
                </span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {woredas.map((w) => (
                <span key={w.slug} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/70">{w.name}</span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[28px] border border-border bg-charcoal lg:col-span-7">
            <iframe
              title="Map of Werabe and Silte Zone, Central Ethiopia"
              src="https://www.google.com/maps?q=Werabe,+Silte+Zone,+Ethiopia&z=9&output=embed"
              className="h-[420px] w-full grayscale-[20%] contrast-[1.05]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
