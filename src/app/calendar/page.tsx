import type { Metadata } from "next";
import { CalendarList } from "@/components/calendar/CalendarList";
import { DateConverter } from "@/components/calendar/DateConverter";

export const metadata: Metadata = {
  title: "Calendar | Visit Werabe",
  description: "Annual cultural, religious and municipal events in Werabe with Ethiopian and Gregorian dates.",
  alternates: { canonical: "https://visitwerabe.vercel.app/calendar" },
};

export default function CalendarPage() {
  return (
    <main className="bg-[#0B0B0A] text-white">
      <section className="border-b border-[#262420] bg-[#0B0B0A] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#EAB308]">Plan your visit</p>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">Werabe cultural calendar</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">
            Plan around Eid, Mawlid, Malkoza, Meskel, and local gatherings. Dates are shown in Gregorian and Ethiopian Calendar (E.C.) where available—religious dates depend on moon sighting, so confirm locally before travel.
          </p>
        </div>
      </section>
      <div className="mx-auto w-full max-w-[1680px] px-4 pt-12 sm:px-6 lg:px-8"><DateConverter /></div>
      <CalendarList />
    </main>
  );
}