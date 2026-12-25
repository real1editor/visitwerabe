import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const foods = [
  { name: "Wesero", note: "Enset staple of the highlands", src: "/images/enset-hospitality.svg" },
  { name: "Kitfo", note: "A celebratory dish for honored guests", src: "/images/worabe-city.svg" },
  { name: "Buna", note: "Coffee ceremony, the scent of welcome", src: "/images/worabe-skyline.svg" },
];

export function HospitalityShowcase() {
  return (
    <section className="bg-obsidian py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Taste of Silte</p>
            <div className="mt-6 flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {foods.map((f) => (
                <figure key={f.name} className="group min-w-[260px] flex-1 sm:min-w-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] border border-border bg-charcoal">
                    <Image src={f.src} alt={f.name} fill sizes="(max-width: 1024px) 70vw, 25vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-display text-2xl font-semibold text-white">{f.name}</p>
                      <p className="mt-1 text-xs leading-5 text-white/68">{f.note}</p>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pb-6">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              <span className="h-px w-8 bg-gold/70" /> Hospitality
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              In Werabe, a visitor is fed before they are asked a single question.
            </h2>
            <p className="mt-6 text-base leading-8 text-white/66">
              Silt'e hospitality is not a performance—it is a way of life. A seat is offered, coffee is roasted, and the table fills with the flavors of the highlands. To visit Werabe is to be welcomed as family.
            </p>
            <Link href="/culture" className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-obsidian transition hover:bg-[#f2f2f2]">
              Discover our culture <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
