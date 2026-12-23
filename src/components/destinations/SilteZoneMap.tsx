"use client";

const woredas = [
  "Worabe City Administration", "Alem Gebeya", "Qibet", "Tora", "Dalocha",
  "Silti", "Misraq Silti", "Lanfro", "Mitto", "Sankura", "Wulbareg",
  "Mirab Azernet Berbere", "Misraq Azernet Berbere", "Alicho Woriro",
];

export function SilteZoneMap() {
  return (
    <section className="wrap py-10" aria-labelledby="silte-map-title">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Silte Zone map</p>
          <h2 id="silte-map-title" className="mt-2 text-2xl font-semibold">Woredas, towns &amp; landmarks</h2>
          <p className="muted mt-3 text-sm leading-6">Use this map for orientation across Worabe and the Silte Zone. Confirm routes and local access before travel.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {woredas.map((name) => (
              <span key={name} className="rounded-full border border-white/10 bg-charcoal px-3 py-1 text-[11px] text-white/80">{name}</span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
          <iframe title="Map of Worabe and Silte Zone, Central Ethiopia" src="https://www.google.com/maps?q=Worabe,+Silte+Zone,+Ethiopia&z=9&output=embed" className="h-[360px] w-full" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
