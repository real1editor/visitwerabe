"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { SectionHeader } from "@/components/ui";

const chapters = [
  { title: "Traditional Silte architecture", image: "/images/worabe-skyline.svg", text: "Stone, timber and thatch shaped for highland weather." },
  { title: "Worabe urban transformation", image: "/images/worabe-city.svg", text: "A growing civic and trading capital." },
  { title: "Artisan weaving & pottery", image: "/images/enset-hospitality.svg", text: "Hands that carry memory into everyday objects." },
  { title: "Highland landscapes", image: "/images/silte-lake.svg", text: "Ridges, farms and open sky." },
];

export function DigitalExhibition() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const chapter = chapters[active];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % chapters.length), 3500);
    return () => window.clearInterval(timer);
  }, [playing]);
  return (
    <section className="wrap py-20">
      <SectionHeader eyebrow="Digital exhibition" title="Visit Werabe Digital Exhibition" description="A widescreen journey through Silte architecture, craft, town life and highland landscapes." />
      <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
        <div className="relative aspect-video">
          <Image src={chapter.image} alt={chapter.title} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <button
            type="button"
            onClick={() => setPlaying((current) => !current)}
            aria-label={playing ? "Pause exhibition" : "Play exhibition"}
            aria-pressed={playing}
            className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur"
          >
            {playing ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7" />}
          </button>
          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-gold">Chapter {active + 1} / {chapters.length}</p>
            <h3 className="mt-2 text-2xl font-semibold md:text-4xl">{chapter.title}</h3>
            <p className="mt-2 max-w-xl text-sm text-white/70">{chapter.text}</p>
          </div>
        </div>
        <div className="grid gap-2 p-3 sm:grid-cols-4">
          {chapters.map((item, index) => (
            <button key={item.title} type="button" onClick={() => setActive(index)} aria-pressed={index === active} className={`rounded-xl px-3 py-2 text-start text-xs transition ${index === active ? "bg-gold text-obsidian" : "bg-white/5 text-white/60 hover:bg-white/10"}`}>
              {item.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

