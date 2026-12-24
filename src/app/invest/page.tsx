import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { investmentPillars, leadershipQuotes, investmentStats, investContact } from "@/data/invest";

export const metadata: Metadata = {
  title: "Invest in Werabe | Visit Werabe",
  description: "Investment opportunities in Werabe and Silte Zone: agro-processing, hospitality, construction, and trade.",
};

const quoteImages = ["/images/worabe-city.svg", "/images/worabe-skyline.svg"];

export default function InvestPage() {
  return (
    <main className="bg-[#0B0B0A] text-white">
      <section className="border-b border-[#262420] bg-[#0B0B0A] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#EAB308]">Invest in Central Ethiopia</p>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">Invest in Werabe</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">
            Werabe is the fast-growing capital of the Silt&apos;e Zone—strategically positioned on the Addis Ababa–Hossana corridor, with fertile highland agriculture, a young workforce, and expanding demand for services, hospitality, and industry.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {investmentStats.map((s) => (
              <div key={s.label} className="rounded-[22px] border border-[#262420] bg-[#161513] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">{s.label}</p>
                <p className="mt-3 font-display text-xl font-semibold text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership quotes */}
      <section className="mx-auto w-full max-w-[1680px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EAB308]"><span className="h-px w-8 bg-[#EAB308]/70" /> Leadership perspective</p>
        <div className="mt-10 space-y-10">
          {leadershipQuotes.map((q, i) => {
            const reverse = i % 2 === 1;
            return (
              <article key={q.name} className="grid gap-8 border-b border-[#262420] pb-10 last:border-b-0 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className={`${reverse ? "lg:order-2" : ""} lg:col-span-5`}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] border border-[#262420] bg-[#161513]">
                    <Image src={quoteImages[i] || "/images/worabe-city.svg"} alt={q.name} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <div className="absolute bottom-0 p-6">
                      <p className="font-display text-2xl font-semibold text-white">{q.name}</p>
                      <p className="mt-1 text-sm text-white/70">{q.role}</p>
                    </div>
                  </div>
                </div>
                <div className={`${reverse ? "lg:order-1" : ""} lg:col-span-7`}>
                  <p className="font-display text-5xl leading-none text-[#EAB308]/50">“</p>
                  <blockquote className="mt-2 font-display text-2xl font-medium leading-relaxed tracking-tight text-white sm:text-3xl md:text-[2.2rem] md:leading-[1.45]">
                    {q.quote}
                  </blockquote>
                  <div className="mt-8 flex items-center gap-4">
                    <span className="h-px w-10 bg-[#EAB308]/70" />
                    <div>
                      <p className="font-semibold text-white">{q.name}</p>
                      <p className="text-sm text-white/50">{q.role}</p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4 pillars */}
      <section className="border-t border-[#262420] bg-[#0D0C0B] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EAB308]"><span className="h-px w-8 bg-[#EAB308]/70" /> Investment opportunities</p>
          <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Four pillars for growth</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/65">
            Priority sectors where Werabe and the Silt&apos;e Zone offer real demand, local resources, and room for responsible investment.
          </p>

          <div className="mt-10 grid gap-px overflow-hidden rounded-[28px] border border-[#262420] bg-[#262420] md:grid-cols-2">
            {investmentPillars.map((pillar, i) => (
              <div key={pillar.id} className="bg-[#161513] p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-3xl italic text-[#EAB308]/45">0{i + 1}</span>
                  <span className="rounded-full border border-[#EAB308]/20 bg-[#EAB308]/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#EAB308]">Priority sector</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{pillar.title}</h3>
                <p className="mt-4 text-base leading-8 text-white/65">{pillar.summary}</p>
                <ul className="mt-6 space-y-3">
                  {pillar.opportunities.map((o) => (
                    <li key={o} className="flex gap-3 text-sm leading-7 text-white/68">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EAB308]" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Background & sources + contact */}
      <section className="border-t border-[#262420] py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-[1680px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EAB308]"><span className="h-px w-8 bg-[#EAB308]/70" /> Background &amp; sources</p>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Grounded in place</h2>
            <p className="mt-5 text-base leading-8 text-white/65">
              The information on this page is a general investment overview for Werabe and the Silt&apos;e Zone. Confirm regulations, incentives, land processes, and current contacts with the appropriate local and regional offices before making decisions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://en.wikipedia.org/wiki/Werabe" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/35 px-4 py-2.5 text-sm font-medium text-[#EAB308] hover:bg-[#EAB308]/10">
                Werabe reference <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="https://en.wikipedia.org/wiki/Silt%27e_Zone" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/35 px-4 py-2.5 text-sm font-medium text-[#EAB308] hover:bg-[#EAB308]/10">
                Silt&apos;e Zone reference <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="https://en.wikipedia.org/wiki/Central_Ethiopia_Regional_State" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/35 px-4 py-2.5 text-sm font-medium text-[#EAB308] hover:bg-[#EAB308]/10">
                Central Ethiopia Region <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[28px] border border-[#262420] bg-[#161513] p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#EAB308]">Contact</p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">{investContact.office}</h3>
              <dl className="mt-6 space-y-4 text-sm">
                <div><dt className="text-white/40">Location</dt><dd className="mt-1 text-white/80">{investContact.city}</dd></div>
                <div><dt className="text-white/40">Phone</dt><dd className="mt-1 text-white/80">{investContact.phone}</dd></div>
                <div><dt className="text-white/40">Email</dt><dd className="mt-1 text-white/80">{investContact.email}</dd></div>
              </dl>
              <p className="mt-6 text-xs leading-6 text-white/40">Details are indicative. Please confirm official contact channels locally.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}