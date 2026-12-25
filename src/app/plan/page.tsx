import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bus, Clock, MapPin } from "lucide-react";
import { travelRoutes, emergencyContacts, bestTime } from "@/data/travelLogistics";

export const metadata: Metadata = {
  title: "Plan Your Visit | Visit Werabe",
  description: "How to get to Werabe from Addis Ababa via Butajira and Kibet (172 km), best seasons, routes, and essential contacts for Silte Zone.",
};

export default function PlanPage() {
  return (
    <main className="bg-[#0B0B0A] text-white">
      <section className="border-b border-[#262420] bg-[#0B0B0A] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#EAB308]">Plan your journey</p>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">Plan your visit to Werabe</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">
            Getting to Werabe is straightforward: the main highland route runs from Addis Ababa through Butajira and Kibet to Werabe—about 172 km. Use the practical guidance below to prepare a safe, respectful trip.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/destinations" className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c81f1f]">
              Explore destinations <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/calendar" className="inline-flex items-center gap-2 rounded-full border border-[#3a3835] px-6 py-3 text-sm font-semibold text-white/85 hover:border-[#EAB308] hover:text-[#EAB308]">
              Check the calendar
            </Link>
          </div>
        </div>
      </section>
      <section id="getting-here" className="border-b border-[#262420] bg-[#0D0C0B] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EAB308]"><Bus className="h-4 w-4" /> Getting to Werabe</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Addis Ababa → Butajira → Kibet → Werabe</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/65">
            The main corridor is roughly 172 km and usually takes 3–4 hours by car. Intercity buses and minibuses also serve the route from Addis Ababa via Butajira. Check current road conditions locally before departure and allow extra time during the rainy season.
          </p>
          <div className="mt-8 overflow-x-auto rounded-[24px] border border-[#262420] bg-[#161513]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#262420] text-xs uppercase tracking-wider text-[#EAB308]">
                <tr><th className="p-4">Route</th><th className="p-4">Distance</th><th className="p-4">Time</th><th className="p-4">Note</th></tr>
              </thead>
              <tbody>
                {travelRoutes.map((route) => (
                  <tr key={route.name} className="border-t border-[#262420]">
                    <td className="p-4 font-medium text-white">{route.name}</td>
                    <td className="p-4 text-[#EAB308]">{route.distance}</td>
                    <td className="p-4 text-white/80">{route.time}</td>
                    <td className="p-4 text-white/60">{route.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[20px] border border-[#262420] bg-[#161513] p-5"><MapPin className="h-5 w-5 text-[#EAB308]" /><p className="mt-3 font-semibold text-white">Key waypoints</p><p className="mt-2 text-sm leading-7 text-white/60">Addis Ababa, Butajira, Kibet, Alem Gebeya, Werabe.</p></div>
            <div className="rounded-[20px] border border-[#262420] bg-[#161513] p-5"><Clock className="h-5 w-5 text-[#EAB308]" /><p className="mt-3 font-semibold text-white">Travel time</p><p className="mt-2 text-sm leading-7 text-white/60">Allow 3–4 hours by private car or bus; confirm departures locally.</p></div>
            <div className="rounded-[20px] border border-[#262420] bg-[#161513] p-5"><ArrowRight className="h-5 w-5 text-[#EAB308]" /><p className="mt-3 font-semibold text-white">In Werabe</p><p className="mt-2 text-sm leading-7 text-white/60">Start with the Cultural Museum, Haji Aliye Mosque, and Saturday Market.</p></div>
          </div>
        </div>
      </section>
      <div className="mx-auto w-full max-w-[1680px] space-y-14 px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EAB308]">Seasons</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white">Best time to visit</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {bestTime.map((item) => (
              <div key={item.season} className="rounded-[24px] border border-[#262420] bg-[#161513] p-6">
                <p className="text-sm font-semibold text-[#EAB308]">{item.season}</p>
                <p className="mt-3 text-sm leading-7 text-white/65">{item.note}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="emergency">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EAB308]">Safety</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white">Emergency &amp; essential contacts</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {emergencyContacts.map((contact) => (
              <div key={contact.name} className="rounded-[24px] border border-[#262420] bg-[#161513] p-6">
                <p className="font-semibold text-white">{contact.name}</p>
                <p className="mt-2 text-sm font-semibold text-[#EAB308]">{contact.phone}</p>
                <p className="mt-2 text-xs leading-6 text-white/55">{contact.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-white/45">Contact details should be verified locally before relying on them in an emergency.</p>
        </section>
      </div>
    </main>
  );
}