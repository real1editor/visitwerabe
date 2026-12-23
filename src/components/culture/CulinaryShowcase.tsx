import Image from "next/image";

const items = [
  { title: "Qocho & Bulla", text: "Enset preparations central to Silte hospitality and everyday meals." },
  { title: "Atekana & coffee", text: "Shared coffee and local preparations mark visits, meetings and celebration." },
  { title: "Honey & dairy", text: "Highland beekeeping and dairy enrich the Silte table." },
  { title: "Hospitality etiquette", text: "Guests are served first; accept with both hands and thank hosts warmly." },
];

export function CulinaryShowcase() {
  return (
    <section className="wrap py-12" aria-labelledby="culinary-title">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Silt&apos;e culinary &amp; hospitality</p>
      <h2 id="culinary-title" className="mt-2 text-2xl font-semibold md:text-3xl">Qocho, Bulla, Atekana and the shared table</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article key={item.title} className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal">
            <div className="relative aspect-[4/3]"><Image src="/images/enset-hospitality.svg" alt={item.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" /></div>
            <div className="p-4"><h3 className="text-base font-semibold">{item.title}</h3><p className="muted mt-1 text-sm">{item.text}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
