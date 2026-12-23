import Image from "next/image";

const stories = [
  { title: "Worabe city and highland gateway", image: "/images/worabe-city.svg", caption: "An illustrated orientation to Worabe and Silte Zone." },
  { title: "Silte Abaya / Tufa Lake", image: "/images/silte-lake.svg", caption: "Wetland landscapes at the Rift edge." },
  { title: "Abrano / Zefo Waterfall", image: "/images/abrano-waterfall.svg", caption: "Seasonal water in the green highlands." },
];

export function FeaturedVideos() {
  return (
    <section className="wrap py-10" aria-labelledby="featured-videos-title">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Illustrated stories &amp; virtual features</p>
      <h2 id="featured-videos-title" className="mt-2 text-2xl font-semibold">Stories from the landscapes and heritage</h2>
      <p className="muted mt-2 text-sm">Illustrated story cards; replace with licensed local footage when verified media is available.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {stories.map((story) => (
          <article key={story.title} className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
            <div className="relative aspect-video">
              <Image src={story.image} alt={story.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              <span className="absolute start-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">Illustrated</span>
            </div>
            <div className="p-4"><h3 className="text-base font-semibold">{story.title}</h3><p className="muted mt-1 text-xs">{story.caption}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
