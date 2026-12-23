import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { calendarEvents } from "@/data/calendarEvents";

export function FestivalSpotlight() {
  return (
    <section className="bg-charcoal py-20 text-white">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image src="/images/worabe-skyline.svg" alt="Worabe mosque at festival time" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <Badge>Festival spotlight</Badge>
          <h2 className="mt-4 text-balance text-3xl font-semibold md:text-5xl">Come for the celebration. Stay for the welcome.</h2>
          <p className="mt-5 text-sm leading-7 text-white/70">
            Eid al-Fitr and Eid al-Adha bring Worabe together in prayer, food and family. Mawlid, Silte culture week and harvest celebrations fill the year with music, craft and shared tables.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {calendarEvents.slice(0, 4).map((event) => (
              <div key={event.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold">{event.title}</p>
                <p className="mt-1 text-xs text-gold">{event.gregorian}</p>
                <p className="mt-1 text-[11px] text-white/60" lang="am">{event.ethiopian}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[10px] text-white/40">*Religious dates depend on moon sighting; confirm locally.</p>
          <Link href="/calendar" className="mt-6 inline-flex rounded-full border border-gold/40 px-5 py-3 text-sm font-semibold text-gold">View full calendar →</Link>
        </div>
      </div>
    </section>
  );
}

