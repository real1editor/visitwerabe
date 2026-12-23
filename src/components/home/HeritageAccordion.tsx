"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { heritageTimeline, historicalLeaders } from "@/data/culture";

const items = [
  ...heritageTimeline.map((item) => ({ title: item.era, text: item.text })),
  ...historicalLeaders.map((item) => ({ title: item.name, text: item.text })),
];

export function HeritageAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-charcoal">
      {items.map((item, index) => (
        <div key={item.title}>
          <button
            type="button"
            onClick={() => setOpen(open === index ? -1 : index)}
            aria-expanded={open === index}
            aria-controls={`heritage-panel-${index}`}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold"
          >
            <span>{item.title}</span>
            <ChevronDown className={`h-4 w-4 text-gold transition ${open === index ? "rotate-180" : ""}`} />
          </button>
          {open === index ? <p id={`heritage-panel-${index}`} className="px-5 pb-4 text-sm leading-7 text-white/70">{item.text}</p> : null}
        </div>
      ))}
    </div>
  );
}
