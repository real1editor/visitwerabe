"use client";

import Image from "next/image";
import { useState } from "react";
import { Phone, Mail } from "lucide-react";
import { hotels, hotelTiers } from "@/data/hotels";

export function HotelDirectory() {
  const [tier, setTier] = useState("All");
  const visible = tier === "All" ? hotels : hotels.filter((hotel) => hotel.tier === tier);

  return (
    <div className="wrap py-16">
      <div className="flex flex-wrap gap-2">
        {["All", ...hotelTiers].map((item) => (
          <button key={item} type="button" onClick={() => setTier(item)} aria-pressed={tier === item} className={`rounded-full border px-4 py-2 text-xs font-semibold ${tier === item ? "border-gold bg-gold text-obsidian" : "border-white/15 text-white/70"}`}>{item}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((hotel) => (
          <article key={hotel.slug} className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
            <div className="relative aspect-[16/9]">
              <Image src={hotel.image} alt={hotel.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-gold px-2 py-1 text-[10px] font-bold text-obsidian">{hotel.tier}</span>
            </div>
            <div className="p-5">
              <p className="text-[10px] uppercase tracking-wider text-gold">{hotel.location}</p>
              <h2 className="mt-1 text-xl font-semibold">{hotel.name}</h2>
              <p className="muted mt-2 text-sm">{hotel.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1 text-[10px] text-white/60">
                {hotel.amenities.map((amenity) => <span key={amenity} className="rounded-full border border-white/10 px-2 py-1">{amenity}</span>)}
              </div>
              <p className="mt-4 text-sm font-semibold text-gold">{hotel.priceRange}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-white/60">
                <span className="inline-flex items-center gap-1"><Phone className="h-3 w-3" /> {hotel.phone}</span>
                {hotel.email ? <span className="inline-flex items-center gap-1"><Mail className="h-3 w-3" /> {hotel.email}</span> : null}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="muted mt-8 text-xs">Rates and contacts are indicative. Confirm directly with each property before booking.</p>
    </div>
  );
}
