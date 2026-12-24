import type { Metadata } from "next";
import { WerabeChat } from "@/components/ai/WerabeChat";
import { SilteTryOnStudio } from "@/components/ai/SilteTryOnStudio";

export const metadata: Metadata = {
  title: "Werabe AI | Visit Werabe",
  description: "Ask Werabe AI about travel in Silte Zone, or preview traditional Silt'e attire with the virtual try-on studio.",
  alternates: { canonical: "https://visitwerabe.vercel.app/werabe-ai" },
};

export default function AiPage() {
  return (
    <main className="bg-[#0B0B0A] text-white">
      <section className="border-b border-[#262420] bg-[#0B0B0A] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/30 bg-[#EAB308]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#EAB308]">
            <span aria-hidden="true">✦</span> AI-Powered
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">Werabe AI</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">
            Two smart experiences for exploring Silt&apos;e Zone: a local travel guide grounded in Werabe knowledge, and a virtual try-on studio for traditional Silt&apos;e attire.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1680px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-display text-2xl italic text-[#EAB308]">01</p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Ask about Werabe</h2>
          <p className="mt-4 text-base leading-8 text-white/65">
            Get practical answers about destinations, festivals, travel routes, food, and culture—grounded in Visit Werabe&apos;s local knowledge base.
          </p>
        </div>
        <div className="mt-10">
          <WerabeChat />
        </div>
      </section>

      <section className="border-t border-[#262420] bg-[#0B0B0A] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-2xl italic text-[#EAB308]">02</p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Silt&apos;e Dress AI <span className="text-white/45">—</span> Virtual Try-On
            </h2>
            <p className="mt-4 text-base leading-8 text-white/65">
              Choose a traditional Silt&apos;e garment, upload your photo, and generate a preview look. This is a demo experience—use a clear front-facing photo for best results.
            </p>
          </div>
          <div className="mt-10">
            <SilteTryOnStudio />
          </div>
        </div>
      </section>
    </main>
  );
}