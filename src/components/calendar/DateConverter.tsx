"use client";

import { useState } from "react";
import { ArrowLeftRight, CalendarDays, Sparkles } from "lucide-react";

const MONTHS_EC = ["Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit", "Megabit", "Miazia", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume"];

function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function jdnToGregorian(jdn: number): { year: number; month: number; day: number } {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

function ethiopianToJdn(year: number, month: number, day: number): number {
  return 1724220 + 365 * (year - 1) + Math.floor((year + 3) / 4) + 30 * (month - 1) + (day - 1);
}

function jdnToEthiopian(jdn: number): { year: number; month: number; day: number } {
  let year = Math.floor((jdn - 1724220) / 365.25);
  while (ethiopianToJdn(year + 1, 1, 1) <= jdn) year += 1;
  while (ethiopianToJdn(year, 1, 1) > jdn) year -= 1;
  const start = ethiopianToJdn(year, 1, 1);
  const diff = jdn - start;
  const month = Math.floor(diff / 30) + 1;
  const day = (diff % 30) + 1;
  return { year, month, day };
}

const seasons = [
  { name: "Enkutatash (Ethiopian New Year)", date: "2026-09-11", note: "Meskerem 1" },
  { name: "Meskel", date: "2026-09-27", note: "Meskerem 17" },
  { name: "Eid al-Fitr*", date: "2027-03-09", note: "Confirm by moon sighting" },
  { name: "Eid al-Adha / Arefa*", date: "2027-05-16", note: "Confirm by moon sighting" },
  { name: "Silte Culture Week", date: "2027-10-01", note: "Tikimt" },
];

function daysUntil(iso: string, today: Date): number {
  const target = new Date(iso + "T00:00:00Z");
  const now = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  return Math.round((target.getTime() - now.getTime()) / 86400000);
}

export function DateConverter() {
  const today = new Date();
  const todayJdn = gregorianToJdn(today.getFullYear(), today.getMonth() + 1, today.getDate());
  const todayEc = jdnToEthiopian(todayJdn);
  const [mode, setMode] = useState<"g2e" | "e2g">("g2e");
  const [gYear, setGYear] = useState(today.getFullYear());
  const [gMonth, setGMonth] = useState(today.getMonth() + 1);
  const [gDay, setGDay] = useState(today.getDate());
  const [eYear, setEYear] = useState(todayEc.year);
  const [eMonth, setEMonth] = useState(todayEc.month);
  const [eDay, setEDay] = useState(todayEc.day);

  const convertedEc = jdnToEthiopian(gregorianToJdn(gYear, gMonth, gDay));
  const convertedG = jdnToGregorian(ethiopianToJdn(eYear, eMonth, eDay));
  const upcoming = seasons
    .map((s) => ({ ...s, days: daysUntil(s.date, today) }))
    .filter((s) => s.days >= 0)
    .sort((a, b) => a.days - b.days)
    .slice(0, 3);
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-[#262420] bg-[#161513] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#EAB308]"><CalendarDays className="h-4 w-4" /> Date converter</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">Gregorian and Ethiopian Calendar</h2>
            <p className="mt-2 text-sm text-white/55">Today: {today.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} | {todayEc.day} {MONTHS_EC[todayEc.month - 1]} {todayEc.year} E.C.</p>
          </div>
          <div className="flex rounded-full border border-[#34312d] bg-[#111110] p-1">
            <button type="button" onClick={() => setMode("g2e")} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${mode === "g2e" ? "bg-[#EAB308] text-[#0B0B0A]" : "text-white/60"}`}>Gregorian to E.C.</button>
            <button type="button" onClick={() => setMode("e2g")} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${mode === "e2g" ? "bg-[#EAB308] text-[#0B0B0A]" : "text-white/60"}`}>E.C. to Gregorian</button>
          </div>
        </div>
        {mode === "g2e" ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
            <div className="grid grid-cols-3 gap-2">
              <label className="text-xs text-white/55">Year<input type="number" value={gYear} min={1900} max={2200} onChange={(e) => setGYear(Number(e.target.value) || 2026)} className="mt-2 w-full rounded-xl border border-[#34312d] bg-[#111110] px-3 py-3 text-white outline-none focus:border-[#EAB308]" /></label>
              <label className="text-xs text-white/55">Month<input type="number" value={gMonth} min={1} max={12} onChange={(e) => setGMonth(Math.min(12, Math.max(1, Number(e.target.value) || 1)))} className="mt-2 w-full rounded-xl border border-[#34312d] bg-[#111110] px-3 py-3 text-white outline-none focus:border-[#EAB308]" /></label>
              <label className="text-xs text-white/55">Day<input type="number" value={gDay} min={1} max={31} onChange={(e) => setGDay(Math.min(31, Math.max(1, Number(e.target.value) || 1)))} className="mt-2 w-full rounded-xl border border-[#34312d] bg-[#111110] px-3 py-3 text-white outline-none focus:border-[#EAB308]" /></label>
            </div>
            <ArrowLeftRight className="mx-auto hidden h-5 w-5 text-[#EAB308] sm:block" />
            <div className="rounded-2xl border border-[#EAB308]/25 bg-[#EAB308]/[0.06] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EAB308]">Ethiopian equivalent</p>
              <p className="mt-2 font-display text-xl font-semibold text-white">{convertedEc.day} {MONTHS_EC[convertedEc.month - 1]} {convertedEc.year} E.C.</p>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
            <div className="grid grid-cols-3 gap-2">
              <label className="text-xs text-white/55">Year<input type="number" value={eYear} min={1850} max={2250} onChange={(e) => setEYear(Number(e.target.value) || 2019)} className="mt-2 w-full rounded-xl border border-[#34312d] bg-[#111110] px-3 py-3 text-white outline-none focus:border-[#EAB308]" /></label>
              <label className="text-xs text-white/55">Month<select value={eMonth} onChange={(e) => setEMonth(Number(e.target.value))} className="mt-2 w-full rounded-xl border border-[#34312d] bg-[#111110] px-3 py-3 text-white outline-none focus:border-[#EAB308]">{MONTHS_EC.map((m, i) => <option key={m} value={i + 1}>{i + 1}. {m}</option>)}</select></label>
              <label className="text-xs text-white/55">Day<input type="number" value={eDay} min={1} max={30} onChange={(e) => setEDay(Math.min(30, Math.max(1, Number(e.target.value) || 1)))} className="mt-2 w-full rounded-xl border border-[#34312d] bg-[#111110] px-3 py-3 text-white outline-none focus:border-[#EAB308]" /></label>
            </div>
            <ArrowLeftRight className="mx-auto hidden h-5 w-5 text-[#EAB308] sm:block" />
            <div className="rounded-2xl border border-[#EAB308]/25 bg-[#EAB308]/[0.06] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EAB308]">Gregorian equivalent</p>
              <p className="mt-2 font-display text-xl font-semibold text-white">{convertedG.day}/{convertedG.month}/{convertedG.year}</p>
            </div>
          </div>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {upcoming.map((s) => (
          <div key={s.name} className="rounded-[22px] border border-[#262420] bg-[#161513] p-5">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EAB308]"><Sparkles className="h-3.5 w-3.5" /> Coming up</p>
            <p className="mt-3 font-display text-lg font-semibold text-white">{s.name}</p>
            <p className="mt-2 inline-flex rounded-full bg-[#DC2626] px-3 py-1 text-xs font-semibold text-white">In {s.days} days</p>
            <p className="mt-3 text-xs text-white/45">{s.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}