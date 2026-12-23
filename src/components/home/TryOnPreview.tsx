import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";

export function TryOnPreview() {
  return (
    <section className="wrap py-20">
      <div className="grid gap-8 rounded-3xl border border-white/10 bg-white p-6 text-obsidian md:grid-cols-2 md:p-10">
        <div>
          <Badge>Silte Style AI</Badge>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">See yourself in Silte attire.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Choose a traditional outfit, upload a clear photo, and preview a cultural look in seconds. Built as a playful introduction to Silte weaving and ceremony.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/ai" className="rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white">Open the AI studio</Link>
            <Link href="/culture" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold">Explore textiles</Link>
          </div>
          <p className="mt-4 text-xs text-slate-500">Demo fallback works without an external image key.</p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { id: "/images/enset-hospitality.svg", alt: "Woven Silte textile detail with traditional patterning" },
            { id: "/images/enset-hospitality.svg", alt: "Layered highland attire inspired by Silte celebration dress" },
            { id: "/images/worabe-skyline.svg", alt: "Handcrafted garment styled for a Silte cultural occasion" },
          ].map(({ id, alt }) => (
            <div key={id} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image src={id} alt={alt} fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


