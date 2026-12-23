import type { Metadata } from "next";
import { investSectors } from "@/data/travelLogistics";
import { InquiryForm } from "@/components/InquiryForm";
import { InstitutionalContext } from "@/components/invest/InstitutionalContext";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Invest in Werabe",
  description: "Investment opportunities in Worabe and Silte Zone: agro-processing, hospitality, trade and light manufacturing.",
  alternates: { canonical: "https://visitwerabe.vercel.app/invest" },
  openGraph: { url: "https://visitwerabe.vercel.app/invest", title: "Invest in Werabe | Visit Werabe", description: "Trade, tourism and value-chain opportunities in Silte Zone.", type: "website" },
  twitter: { card: "summary_large_image", title: "Invest in Werabe | Visit Werabe", description: "Explore responsible investment opportunities in Worabe." },
};

export default function InvestPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="Invest" title="Invest in Werabe" description="Worabe sits on the Addis Ababa–Butajira–Hossana corridor, with growing trade, services and tourism." />
        </div>
      </section>
      <InstitutionalContext />
      <div className="wrap grid gap-10 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold">A strategic gateway in Central Ethiopia</h2>
          <p className="prose-werabe mt-3 text-sm leading-7">Worabe combines a growing urban market with access to highland agriculture, livestock, textiles and tourism. Investors can partner with local government and community institutions on responsible projects that create jobs and strengthen value chains.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {investSectors.map((sector) => (
              <article key={sector.title} className="rounded-2xl border border-white/10 bg-charcoal p-5">
                <h3 className="text-lg font-semibold">{sector.title}</h3>
                <p className="muted mt-2 text-sm leading-6">{sector.description}</p>
              </article>
            ))}
          </div>
        </div>
        <aside>
          <h2 className="text-lg font-semibold">Investor inquiry</h2>
          <p className="muted mt-2 text-sm">Tell us what you are planning. This demo form validates and returns a structured response.</p>
          <div className="mt-4"><InquiryForm /></div>
        </aside>
      </div>
    </>
  );
}
