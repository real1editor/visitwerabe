"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";

const VIDEO_ID = "Rkwk7036_7U";

const videos = [
  { title: "Silt'e Traditional Dance & Celebration", desc: "Experience the rhythm, color, and communal joy of Silt'e cultural performances.", tag: "Culture", thumb: "/images/enset-hospitality.svg", embed: `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&autoplay=1` },
  { title: "Werabe City Highlights", desc: "A look at the streets, markets, and everyday life of the Silte Zone capital.", tag: "City", thumb: "/images/worabe-city.svg", embed: `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&start=45&autoplay=1` },
  { title: "Central Ethiopia Landscapes", desc: "Highlands, lakes, and green horizons across the region surrounding Werabe.", tag: "Landscape", thumb: "/images/silte-lake.svg", embed: `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&start=90&autoplay=1` },
];

function VideoCard({ video }: { video: (typeof videos)[number] }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="overflow-hidden rounded-[28px] border border-[#262420] bg-[#161513] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-video bg-[#0B0B0A]">
        {playing ? (
          <iframe className="absolute inset-0 h-full w-full" src={video.embed} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`} className="group absolute inset-0 block w-full text-left">
            <Image src={video.thumb} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/45 to-[#0B0B0A]/25" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#EAB308]/60 bg-[#0B0B0A]/70 text-[#EAB308] backdrop-blur transition group-hover:bg-[#EAB308] group-hover:text-[#0B0B0A]"><Play className="h-6 w-6 fill-current" /></span>
            <span className="absolute left-4 top-4 rounded-full bg-[#0B0B0A]/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EAB308] backdrop-blur">Watch film</span>
          </button>
        )}
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EAB308]">{video.tag}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">{video.title}</h3>
        <p className="mt-2 text-sm leading-7 text-white/60">{video.desc}</p>
      </div>
    </div>
  );
}
export function VideoShowcase() {
  return (
    <section className="bg-[#0B0B0A] py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EAB308]"><span className="h-px w-8 bg-[#EAB308]/70" /> Watch &amp; feel</p>
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">Stories in motion.</h2>
            <p className="mt-5 text-base leading-8 text-white/65">Dance, city life, and landscapes—see Werabe and the Silt&apos;e Zone before you arrive.</p>
          </div>
          <Link href="/gallery" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-[#EAB308] hover:text-[#EAB308]">
            Explore the gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 xl:grid-cols-12">
          <div className="xl:col-span-7"><VideoCard video={videos[0]} /></div>
          <div className="grid gap-6 xl:col-span-5">{videos.slice(1).map((v) => <VideoCard key={v.title} video={v} />)}</div>
        </div>
        <p className="mt-6 text-xs text-white/35">Fallback thumbnails are shown until you press play; replace with official Visit Werabe footage as it becomes available.</p>
      </div>
    </section>
  );
}