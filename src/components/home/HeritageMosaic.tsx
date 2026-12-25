import Image from "next/image";

const left = [
  { src: "/images/enset-hospitality.svg", alt: "Silt'e food and coffee" , tall: false},
  { src: "/images/worabe-city.svg", alt: "Werabe market life", tall: true },
];
const right = [
  { src: "/images/silte-lake.svg", alt: "Silte landscape", tall: true },
  { src: "/images/worabe-skyline.svg", alt: "Werabe heritage landmark", tall: false },
];

export function HeritageMosaic() {
  return (
    <section className="bg-[#0D0C0B] py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="grid gap-4 lg:col-span-3">
            <div className="relative min-h-[260px] overflow-hidden rounded-[24px] border border-border">
              <Image src={left[0].src} alt={left[0].alt} fill sizes="(max-width:1024px) 100vw, 25vw" className="object-cover" />
            </div>
            <div className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-border">
              <Image src={left[1].src} alt={left[1].alt} fill sizes="(max-width:1024px) 100vw, 25vw" className="object-cover" />
            </div>
          </div>

          <div className="relative min-h-[520px] overflow-hidden rounded-[28px] border border-border lg:col-span-6 lg:min-h-[720px]">
            <Image src="/images/abrano-waterfall.svg" alt="Silte Zone natural heritage" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Visit Werabe / Heritage</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                Stories in every frame.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/72">
                From woven cloth and coffee ceremonies to lakes, waterfalls, and faith landmarks—Silte heritage is lived, not only remembered.
              </p>
              <p className="mt-6 font-display text-2xl italic text-gold">15 Woredas &amp; Towns</p>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-3">
            <div className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-border">
              <Image src={right[0].src} alt={right[0].alt} fill sizes="(max-width:1024px) 100vw, 25vw" className="object-cover" />
            </div>
            <div className="relative min-h-[260px] overflow-hidden rounded-[24px] border border-border">
              <Image src={right[1].src} alt={right[1].alt} fill sizes="(max-width:1024px) 100vw, 25vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
