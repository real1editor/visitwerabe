import type { Metadata } from "next";
import { travelRoutes, emergencyContacts, bestTime } from "@/data/travelLogistics";
import { SilteZoneMap } from "@/components/destinations/SilteZoneMap";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description: "How to get to Worabe, best seasons, routes, distances and emergency contacts for Silte Zone.",
  alternates: { canonical: "https://visitwerabe.vercel.app/plan" },
  openGraph: { url: "https://visitwerabe.vercel.app/plan", title: "Plan Your Visit | Visit Werabe", description: "Routes, seasons and essential contacts for Silte Zone.", type: "website" },
  twitter: { card: "summary_large_image", title: "Plan Your Visit | Visit Werabe", description: "Prepare a safe, respectful trip to Worabe." },
};

export default function PlanPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-charcoal py-16">
        <div className="wrap">
          <SectionHeader as="h1" eyebrow="Plan" title="Plan your visit to Worabe" description="Routes, seasons and essential contacts for a safe, respectful trip to Silte Zone." />
        </div>
      </section>
      <SilteZoneMap />
      <div className="wrap space-y-14 py-16">
        <section id="getting-here">
          <h2 className="text-2xl font-semibold">Getting to Worabe</h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-charcoal text-xs uppercase tracking-wider text-gold">
                <tr><th className="p-4">Route</th><th className="p-4">Distance</th><th className="p-4">Time</th><th className="p-4">Note</th></tr>
              </thead>
              <tbody>
                {travelRoutes.map((route) => (
                  <tr key={route.name} className="border-t border-white/10">
                    <td className="p-4">{route.name}</td><td className="p-4">{route.distance}</td><td className="p-4">{route.time}</td><td className="p-4 text-white/60">{route.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Best time to visit</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {bestTime.map((item) => (
              <div key={item.season} className="rounded-2xl border border-white/10 bg-charcoal p-5">
                <p className="text-sm font-semibold text-gold">{item.season}</p>
                <p className="muted mt-2 text-sm">{item.note}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="emergency">
          <h2 className="text-2xl font-semibold">Emergency & essential contacts</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {emergencyContacts.map((contact) => (
              <div key={contact.name} className="rounded-2xl border border-white/10 bg-charcoal p-5">
                <p className="text-sm font-semibold">{contact.name}</p>
                <p className="mt-1 text-sm text-gold">{contact.phone}</p>
                <p className="muted mt-1 text-xs">{contact.note}</p>
              </div>
            ))}
          </div>
          <p className="muted mt-4 text-xs">Contact details should be verified locally before relying on them in an emergency.</p>
        </section>
      </div>
    </>
  );
}
