import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PreFooterCTA() {
  return (
    <section className="bg-[#121110] py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 border-t border-border pt-2 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Plan your journey</p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[0.98] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Werabe is closer
              <br />
              <span className="text-white/55">than you think.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/64">
              Just 172 km from Addis Ababa, the heart of Silt&apos;e Zone is ready to welcome you—whether for a day, a festival, or a lifetime of connection.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <Link href="/destinations" className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#c81f1f]">
              Start with the destinations <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/plan#getting-here" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white/90 transition hover:border-gold hover:text-gold">
              How to get to Werabe
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
