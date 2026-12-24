"use client";

import Image from "next/image";
import { MapPin, Phone, CheckCircle2 } from "lucide-react";
import { hotels } from "@/data/hotels";

export function HotelDirectory() {
  return (
    <section className="bg-obsidian py-16 text-white sm:py-20">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="space-y-10 sm:space-y-14">
          {hotels.map((hotel, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={hotel.slug}
                className="grid items-center gap-8 border-b border-border pb-10 last:border-b-0 lg:grid-cols-2 lg:gap-12 lg:pb-14"
              >
                <div className={reverse ? "lg:order-2" : ""}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[30px] border border-border bg-charcoal">
                    <Image src={hotel.image} alt={hotel.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-700 hover:scale-[1.02]" />
                    <div className="absolute left-5 top-5">
                      <span className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ${hotel.status === "planned" ? "bg-gold text-obsidian" : "bg-white/90 text-obsidian"}`}>
                        {hotel.tier}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={reverse ? "lg:order-1" : ""}>
                  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                    <MapPin className="h-3.5 w-3.5" />
                    {hotel.locationTag || hotel.location}
                  </p>
                  <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                    {hotel.name}
                  </h2>
                  <p className="mt-3 text-sm text-white/45">{hotel.location}</p>
                  <p className="mt-6 max-w-xl text-base leading-8 text-white/68">{hotel.summary}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {hotel.amenities.slice(0, 5).map((amenity) => (
                      <span key={amenity} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/72">
                        <CheckCircle2 className="h-3 w-3 text-gold" />
                        {amenity}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Indicative rate</p>
                      <p className="mt-1 text-lg font-semibold text-gold">{hotel.priceRange}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Contact</p>
                      <p className="mt-1 inline-flex items-center gap-2 text-sm text-white/72"><Phone className="h-3.5 w-3.5 text-gold" /> {hotel.phone}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 rounded-2xl border border-border bg-charcoal/60 px-5 py-4 text-sm leading-7 text-white/55">
          <span className="font-semibold text-gold">Note:</span> Rates and contact details are indicative. Please confirm availability, current pricing, and directions directly with each property before booking.
        </p>
      </div>
    </section>
  );
}
