"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { festivals, culinaryTraditions, heritageTimeline, historicalLeaders } from "@/data/culture";
import { Phrasebook } from "@/components/culture/Phrasebook";

const tabs = [
  { id: "all", label: "All" },
  { id: "festivals", label: "Festivals" },
  { id: "foods", label: "Foods" },
  { id: "history", label: "History" },
] as const;

const foodGrid = [
  { name: "Wesero / Kocho", local: "ወሰሮ / ቆጮ", desc: "The enset staple of the Silt'e highlands, fermented with care and served with spiced butter or meat.", image: "/images/enset-hospitality.svg" },
  { name: "Bulla", local: "ቡላ", desc: "A fine enset porridge or drink, nourishing and often prepared for honored guests.", image: "/images/enset-hospitality.svg" },
  { name: "Ayib", local: "አይብ", desc: "Fresh highland cheese that balances spice and brings softness to the shared plate.", image: "/images/worabe-city.svg" },
  { name: "Kitfo", local: "ክትፎ", desc: "Minced beef seasoned with mitmita and niter kibbeh, a celebration dish of respect.", image: "/images/worabe-skyline.svg" },
  { name: "Roasted Barley (Kolo)", local: "ቆሎ", desc: "A crunchy, comforting snack shared with coffee and conversation.", image: "/images/worabe-city.svg" },
  { name: "Niter Kibbeh & Spices", local: "ንጥር ቅቤ", desc: "Aromatic spiced butter that carries the flavor of Silt'e home cooking.", image: "/images/enset-hospitality.svg" },
];

export function CultureContent() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("all");

  useEffect(() => {
    const ids = ["festivals", "foods", "history"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id as any); });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    if (id === "all") { window.scrollTo({ top: 0, behavior: "smooth" }); setActive("all"); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const show = (section: "festivals" | "foods" | "history") => active === "all" || active === section;

  return (
    <main className="bg-obsidian text-white">
      <section className="relative min-h-[68vh] overflow-hidden">
        <Image src="/images/enset-hospitality.svg" alt="Silt'e culture and hospitality" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/75 to-obsidian/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/30" />
        <div className="relative mx-auto flex min-h-[68vh] w-full max-w-[1680px] flex-col justify-end px-4 pb-16 pt-32 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-gold">Living heritage of Silt&apos;e Zone</p>
          <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">Culture &amp; Festivals</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Faith, food, craft, and celebration—discover the traditions that make Werabe warm, rooted, and unforgettable.
          </p>
        </div>
      </section>

      <div className="sticky top-[76px] z-30 border-y border-border bg-obsidian/92 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1680px] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8 no-scrollbar">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => scrollTo(t.id)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${(active === t.id) ? "bg-gold text-obsidian" : "border border-white/15 text-white/75 hover:border-gold/50 hover:text-white"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {show("festivals") && (
        <section id="festivals" className="scroll-mt-36 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold"><span className="h-px w-8 bg-gold/70" /> Festivals</p>
            <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
              <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:col-span-7">Celebrations that bring the community together.</h2>
              <p className="text-base leading-8 text-white/65 lg:col-span-5">In Werabe, festivals are lived in the streets, mosques, homes, and markets—moments of prayer, generosity, music, and shared meals.</p>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">Faith &amp; community</p>
                <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Eid al-Fitr &amp; Arefa</h3>
                <p className="mt-5 text-base leading-8 text-white/68">
                  Eid in Werabe is a season of togetherness. After prayer, families open their homes, children wear new clothes, and the city fills with visits, food, and kindness. Arefa (Eid al-Adha) carries the same spirit of generosity and community care across the Silt&apos;e Zone.
                </p>
                <div className="mt-6 space-y-4">
                  {festivals.filter(f => ["eid-al-fitr","eid-al-adha-arefa","mewlid","ashura"].includes(f.id)).map((f) => (
                    <div key={f.id} className="border-l-2 border-gold/30 pl-4">
                      <p className="font-semibold text-white">{f.name} <span className="ml-2 font-ethiopic text-sm font-normal text-gold/80">{f.localName}</span></p>
                      <p className="mt-1 text-sm leading-7 text-white/58">{f.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-border sm:row-span-2 sm:min-h-[520px]">
                  <Image src="/images/worabe-skyline.svg" alt="Eid celebration in Werabe" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                </div>
                <div className="relative min-h-[240px] overflow-hidden rounded-[28px] border border-border">
                  <Image src="/images/worabe-city.svg" alt="Community gathering" fill sizes="(max-width:1024px) 100vw, 25vw" className="object-cover" />
                </div>
                <div className="relative min-h-[240px] overflow-hidden rounded-[28px] border border-border">
                  <Image src="/images/enset-hospitality.svg" alt="Festive hospitality" fill sizes="(max-width:1024px) 100vw, 25vw" className="object-cover" />
                </div>
              </div>
            </div>

            <div className="mt-20 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="relative min-h-[240px] overflow-hidden rounded-[28px] border border-border">
                  <Image src="/images/enset-hospitality.svg" alt="Malkoza cultural celebration" fill sizes="(max-width:1024px) 100vw, 25vw" className="object-cover" />
                </div>
                <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-border sm:row-span-2 sm:min-h-[520px]">
                  <Image src="/images/worabe-city.svg" alt="Silt'e cultural day" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                </div>
                <div className="relative min-h-[240px] overflow-hidden rounded-[28px] border border-border">
                  <Image src="/images/silte-lake.svg" alt="Silte Zone landscape" fill sizes="(max-width:1024px) 100vw, 25vw" className="object-cover" />
                </div>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">Culture &amp; identity</p>
                <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Malkoza &amp; Silt&apos;e Cultural Day</h3>
                <p className="mt-5 text-base leading-8 text-white/68">
                  Malkoza is a proud expression of Silt&apos;e identity—music, dance, traditional dress, and community gathering. Alongside annual cultural days and the weekly Saturday market, it keeps heritage visible, joyful, and shared with the next generation.
                </p>
                <div className="mt-6 space-y-4">
                  {festivals.filter(f => ["malkoza","silte-cultural-day","meskel","werabe-market-day"].includes(f.id)).map((f) => (
                    <div key={f.id} className="border-l-2 border-gold/30 pl-4">
                      <p className="font-semibold text-white">{f.name} <span className="ml-2 font-ethiopic text-sm font-normal text-gold/80">{f.localName}</span></p>
                      <p className="mt-1 text-sm leading-7 text-white/58">{f.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {show("foods") && (
        <section id="foods" className="scroll-mt-36 border-t border-border bg-[#0D0C0B] py-20 sm:py-24">
          <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold"><span className="h-px w-8 bg-gold/70" /> Food &amp; drink</p>
            <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
              <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:col-span-7">Food from the enset &amp; highland garden.</h2>
              <p className="text-base leading-8 text-white/65 lg:col-span-5">Silt&apos;e cuisine is generous, earthy, and made to be shared. Enset, dairy, spice, and coffee form a table that welcomes every guest.</p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              <div className="relative min-h-[420px] overflow-hidden rounded-[30px] border border-border lg:col-span-7">
                <Image src="/images/enset-hospitality.svg" alt="Traditional Silt'e food" fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">The shared table</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-white">Traditional Food &amp; Hospitality</p>
                </div>
              </div>
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-lg leading-9 text-white/75">
                  In Werabe, a guest is never left hungry. Meals are served with care—often from a shared plate—bringing together enset, fresh cheese, spiced butter, and the warmth of conversation.
                </p>
                <p className="mt-5 text-base leading-8 text-white/62">
                  From everyday home cooking to festival feasts, Silt&apos;e food reflects the highland landscape and the values of generosity and respect.
                </p>
                <Link href="/destinations" className="mt-8 inline-flex text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-8 hover:text-[#f3d06a]">Explore where to taste it →</Link>
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {foodGrid.map((f) => (
                <article key={f.name} className="overflow-hidden rounded-[24px] border border-border bg-charcoal">
                  <div className="relative aspect-[4/3]">
                    <Image src={f.image} alt={f.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-semibold text-white">{f.name}</h3>
                    <p className="mt-1 font-ethiopic text-sm text-gold/80">{f.local}</p>
                    <p className="mt-3 text-sm leading-7 text-white/62">{f.desc}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-16 grid gap-8 rounded-[30px] border border-border bg-charcoal p-8 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">Traditional drinks</p>
                <h3 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">Buna &amp; the coffee ceremony</h3>
                <p className="mt-5 text-base leading-8 text-white/68">
                  Coffee in Werabe is more than a drink—it is an invitation to slow down. Beans are washed, roasted, ground, and brewed in a jebena while incense rises and stories are shared. To be offered buna is to be welcomed.
                </p>
                <p className="mt-4 text-sm leading-7 text-white/58">Guests are served in rounds, with respect and patience at the center of the ritual.</p>
              </div>
              <div className="relative min-h-[320px] overflow-hidden rounded-[24px] lg:col-span-7">
                <Image src="/images/enset-hospitality.svg" alt="Ethiopian coffee ceremony" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>
      )}

      {show("history") && (
        <section id="history" className="scroll-mt-36 border-t border-border py-20 sm:py-24">
          <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold"><span className="h-px w-8 bg-gold/70" /> History &amp; crafts</p>
            <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Roots, craft, and living memory.</h2>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="overflow-hidden rounded-[28px] border border-border bg-charcoal">
                <div className="relative aspect-[16/10]">
                  <Image src="/images/worabe-skyline.svg" alt="Traditional Silt'e architecture" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Architecture</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">Traditional Silt&apos;e architecture</h3>
                  <p className="mt-3 text-base leading-8 text-white/65">Highland homes and compounds are shaped by climate, family, and community. Local materials, thoughtful layouts, and shared courtyards reflect a way of life built around hospitality and resilience.</p>
                </div>
              </div>
              <div className="overflow-hidden rounded-[28px] border border-border bg-charcoal">
                <div className="relative aspect-[16/10]">
                  <Image src="/images/enset-hospitality.svg" alt="Handloom weaving Tibeb" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Craft</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">Handloom weaving &amp; <span className="italic text-gold">Tibeb</span></h3>
                  <p className="mt-3 text-base leading-8 text-white/65">Silt&apos;e weavers create textiles that carry meaning—colorful borders, patterns, and garments worn with pride at weddings, festivals, and daily life. Each piece is a thread between generations.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">Timeline</p>
                <h3 className="mt-4 font-display text-3xl font-semibold text-white">A history rooted in the highlands</h3>
                <p className="mt-4 text-base leading-8 text-white/65">The story of Werabe and the Silt&apos;e people is one of faith, trade, resilience, and community.</p>
                <div className="mt-8 space-y-6">
                  {heritageTimeline.map((item, i) => (
                    <div key={item.era} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 bg-gold/10 font-display text-sm text-gold">{i + 1}</span>
                        {i < heritageTimeline.length - 1 && <span className="mt-2 h-full w-px bg-border" />}
                      </div>
                      <div className="pb-2">
                        <p className="font-semibold text-white">{item.era}</p>
                        <p className="mt-2 text-sm leading-7 text-white/62">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">People &amp; memory</p>
                <h3 className="mt-4 font-display text-3xl font-semibold text-white">Leaders, scholars, and artisans</h3>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {historicalLeaders.map((p) => (
                    <div key={p.name} className="rounded-[24px] border border-border bg-charcoal p-6">
                      <p className="font-display text-xl font-semibold text-white">{p.name}</p>
                      <p className="mt-3 text-sm leading-7 text-white/62">{p.text}</p>
                    </div>
                  ))}
                </div>
                <div className="relative mt-6 min-h-[260px] overflow-hidden rounded-[24px] border border-border">
                  <Image src="/images/worabe-city.svg" alt="Werabe heritage" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <p className="absolute bottom-5 left-6 font-display text-2xl italic text-white">A living heritage, carried forward.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      <Phrasebook />
    </main>
  );
}