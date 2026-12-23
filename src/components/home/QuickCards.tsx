"use client";

import Link from "next/link";
import { BedDouble, Compass, Landmark, Map } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const quick = [
  { href: "/destinations", label: "quick.destinations", note: "quick.destinationsNote", icon: Compass },
  { href: "/culture", label: "quick.culture", note: "quick.cultureNote", icon: Landmark },
  { href: "/hotels", label: "quick.hotels", note: "quick.hotelsNote", icon: BedDouble },
  { href: "/plan", label: "quick.plan", note: "quick.planNote", icon: Map },
];

export function QuickCards() {
  const { t } = useI18n();
  return (
    <div className="wrap relative z-20 -mt-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quick.map(({ href, label, note, icon: Icon }, index) => (
          <Link key={href} href={href} className="group rounded-3xl border border-white/10 bg-charcoal p-5 shadow-glow transition hover:-translate-y-1 hover:border-gold/50">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/10 text-gold">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-gold/70">0{index + 1}</span>
            </div>
            <h3 className="mt-4 text-base font-semibold">{t(label)}</h3>
            <p className="muted mt-1 text-xs">{t(note)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
