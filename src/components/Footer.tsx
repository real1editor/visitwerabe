"use client";

import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { useI18n } from "@/i18n/I18nProvider";

const explore = [
  ["/news", "News"], ["/destinations", "Destinations"], ["/hotels", "Hotels"],
  ["/culture", "Culture"], ["/gallery", "Gallery"], ["/ai", "Werabe AI"],
];
const plan = [
  ["/plan#getting-here", "Getting to Worabe"], ["/calendar", "When to Visit"],
  ["/hotels", "Where to Stay"], ["/invest", "Invest in Werabe"],
  ["/plan#emergency", "Emergency Contacts"],
];

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-white/10 bg-obsidian py-16 text-white">
      <div className="wrap grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm font-semibold tracking-[0.3em] text-gold">VISIT WERABE</p>
          <p className="muted mt-4 text-sm leading-6">{t("footer.intro")}</p>
          <p className="mt-4 text-xs text-white/50">© 2019 E.C. / 2026 Visit Werabe</p>
          <p className="text-xs text-white/50">Worabe, Silte Zone, Central Ethiopia Regional State</p>
          <p className="mt-3 rounded-full border border-gold/30 px-3 py-1 text-[10px] text-gold">visitwerabe.vercel.app</p>
        </div>
        <nav aria-label={t("footer.explore")}>
          <h4 className="text-sm font-semibold text-gold">{t("footer.explore")}</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {explore.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-gold">{label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label={t("footer.plan")}>
          <h4 className="text-sm font-semibold text-gold">{t("footer.plan")}</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {plan.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-gold">{label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h4 className="text-sm font-semibold text-gold">{t("footer.festivalAlerts")}</h4>
          <p className="muted mt-3 text-xs">{t("newsletter.festivalAlerts")}</p>
          <div className="mt-3"><NewsletterForm /></div>
        </div>
      </div>
    </footer>
  );
}
