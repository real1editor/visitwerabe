import Image from "next/image";
import { galleryItems } from "@/data/gallery";

export function PhotoFilmstrip() {
  const strip = [...galleryItems, ...galleryItems];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-charcoal py-6">
      <div className="flex w-max animate-marquee gap-4">
        {strip.map((item, index) => (
          <div key={`${item.id}-${index}`} className="relative h-40 w-64 shrink-0 overflow-hidden rounded-2xl">
            <Image src={item.image} alt={`${item.title} — ${item.caption}`} fill sizes="256px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <p className="absolute bottom-3 left-3 text-xs font-medium text-white">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
