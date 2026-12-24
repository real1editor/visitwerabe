"use client";

import { useState } from "react";
import { CalendarDays, Moon, Landmark, Building2 } from "lucide-react";
import { calendarEvents } from "@/data/calendarEvents";

const filters = ["all", "religious", "cultural", "municipal"] as const;
type Filter = (typeof filters)[number];

const icons: Record<string, typeof CalendarDays> = {
  religious: Moon,
  cultural: Landmark,
  municipal: Building2,
};

export function CalendarList() {
  const [type, setType] = useState<Filter>("all");
  const visible = [...calendarEvents]
    .filter((event) => type === "all" || event.type === type)
    .sort((a, b) => a.month - b.month);

  return (
    <section className="bg-[#0B0B0A] py-14 text-white sm:py-16">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3" role="group" aria-label="Calendar filters">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setType(item)}
              aria-pressed={type === item}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold capitalize transition ${type === item ? "bg-[#EAB308] text-[#0B0B0A]" : "border border-[#3a3835] text-white/75 hover:border-[#EAB308]/50 hover:text-white"}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4">
          {visible.map((event) => {
            const Icon = icons[event.type] ?? CalendarDays;
            return (
              <article key={event.id} className="grid gap-5 rounded-[24px] border border-[#262420] bg-[#161513] p-6 md:grid-cols-[260px_1fr] md:gap-8 md:p-7">
                <div className="border-b border-[#262420] pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/20 bg-[#EAB308]/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
                    <Icon className="h-3.5 w-3.5" />
                    {event.type}
                  </div>
                  <p className="mt-4 text-sm font-medium text-white">
                    <span className="text-white/40">Gregorian: </span>{event.gregorian}
                  </p>
                  <p className="mt-2 text-sm text-[#EAB308]/90" lang="am">
                    <span className="text-white/40">E.C.: </span>{event.ethiopian}
                  </p>
                </div>
                <div className="flex flex-col justify-center">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-white">{event.title}</h2>
                  <p className="mt-3 max-w-3xl text-base leading-8 text-white/65">{event.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-sm leading-7 text-white/45">
          * Islamic holiday dates depend on moon sighting and may vary. Confirm locally before making travel plans.
        </p>
      </div>
    </section>
  );
}