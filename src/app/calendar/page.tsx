import type { Metadata } from "next";
import { CalendarList } from "@/components/calendar/CalendarList";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Calendar",
  description: "Annual cultural, religious and municipal events in Worabe with Ethiopian and Gregorian dates.",
  alternates: { canonical: "https://visitwerabe.vercel.app/calendar" },
  openGraph: { url: "https://visitwerabe.vercel.app/calendar", title: "Calendar | Visit Werabe", description: "Dual E.C. and Gregorian dates for Worabe festivals and events.", type: "website" },
  twitter: { card: "summary_large_image", title: "Calendar | Visit Werabe", description: "Plan around Eid, Mawlid, culture week and municipal events." },
};

export default function CalendarPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="Events" title="Werabe cultural calendar" description="Plan around Eid, Mawlid, culture week and municipal events. Religious dates depend on moon sighting; confirm locally." />
        </div>
      </section>
      <CalendarList />
    </>
  );
}
