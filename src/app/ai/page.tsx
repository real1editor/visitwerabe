import type { Metadata } from "next";
import { AiStudioTabs } from "@/components/ai/AiStudioTabs";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Werabe AI",
  description: "Ask Werabe AI for travel help or preview traditional Silte attire with the virtual try-on studio.",
  alternates: { canonical: "https://visitwerabe.vercel.app/ai" },
  openGraph: { url: "https://visitwerabe.vercel.app/ai", title: "Werabe AI | Visit Werabe", description: "A local travel concierge and Silte Style demo studio.", type: "website" },
  twitter: { card: "summary_large_image", title: "Werabe AI | Visit Werabe", description: "Travel guidance and a virtual traditional attire preview." },
};

export default function AiPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="AI studio" title="Werabe AI & Silte Style AI" description="A travel concierge grounded in Worabe and Silte Zone, plus a playful traditional-attire preview." />
        </div>
      </section>
      <AiStudioTabs />
    </>
  );
}
