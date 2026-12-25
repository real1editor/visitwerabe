"use client";

import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { useI18n } from "@/i18n/I18nProvider";

const exploreLinks = [
  ["/news", "news"],
  ["/destinations", "destinations"],
  ["/hotels", "hotels"],
  ["/culture", "culture"],
  ["/gallery", "gallery"],
  ["/werabe-ai", "ai"],
] as const;

const planLinks = [
  ["/plan#getting-here", "gettingToWerabe"],
  ["/calendar", "whenToVisit"],
  ["/hotels", "whereToStay"],
  ["/plan", "planVisit"],
] as const;

function FooterBrandMark() {
  return (
    <span className="relative grid h-12 w-12 place-items-center rounded-full border border-gold/45 bg-[#12110F]" aria-hidden="true">
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="13" stroke="#EAB308" strokeWidth="1" opacity="0.9" />
        <circle cx="16" cy="16" r="9.5" stroke="#EAB308" strokeWidth="0.75" opacity="0.45" />
        <path d="M16 6.5L17.6 11.2L22.5 11.5L18.7 14.6L20 19.5L16 16.7L12 19.5L13.3 14.6L9.5 11.5L14.4 11.2L16 6.5Z" fill="#EAB308" fillOpacity="0.18" stroke="#EAB308" strokeWidth="0.8" strokeLinejoin="round" />
        <path d="M16 11.5V21.5M11.5 16H20.5" stroke="#EAB308" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M8.5 23.5C10.5 21.8 13 21 16 21C19 21 21.5 21.8 23.5 23.5" stroke="#EAB308" strokeWidth="0.8" strokeLinecap="round" />
        <circle cx="16" cy="16" r="1.2" fill="#EAB308" />
      </svg>
    </span>
  );
}

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border bg-[#0A0A09] text-white">
      <div className="mx-auto w-full max-w-[1680px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Top row */}
        <div className="grid gap-12 border-b border-border pb-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <FooterBrandMark />
              <span className="font-display text-[2rem] font-semibold tracking-tight text-gold">
                Visit <span className="text-[#F2D37A]">Werabe</span>
              </span>
            </Link>
            <p className="mt-6 font-ethiopic text-lg leading-relaxed text-gold/90" lang="am">
              እንኳን ወደ ወራቤ በደህና መጡ <span className="text-white/40">/</span> <span lang="stv">ኑ ወሬቤ ሙስኬ</span>
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-8 text-white/68">
              {t("footer.summary")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:col-span-7 lg:grid-cols-2 lg:justify-items-end">
            <nav aria-label={t("footer.explore")} className="lg:min-w-[180px]">
              <h3 className="text-sm font-semibold tracking-wide text-white">{t("footer.explore")}</h3>
              <ul className="mt-5 space-y-3.5">
                {exploreLinks.map(([href, key]) => (
                  <li key={href}>
                    <Link href={href} className="text-[15px] text-white/68 transition hover:text-gold">
                      {t(`nav.${key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={t("footer.plan")} className="lg:min-w-[180px]">
              <h3 className="text-sm font-semibold tracking-wide text-white">{t("footer.plan")}</h3>
              <ul className="mt-5 space-y-3.5">
                {planLinks.map(([href, key]) => (
                  <li key={href + key}>
                    <Link href={href} className="text-[15px] text-white/68 transition hover:text-gold">
                      {t(`footer.${key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Newsletter row */}
        <div className="grid gap-6 border-b border-border py-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold/90">Newsletter</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">
              {t("footer.newsletterTitle")}
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/58">{t("footer.newsletterNote")}</p>
          </div>
          <div className="lg:col-span-8">
            <NewsletterForm variant="footer" />
          </div>
        </div>

        {/* Attribution */}
        <div className="flex flex-col items-center gap-4 border-b border-border py-8 text-center">
          <p className="text-sm text-white/55">
            <span>{t("footer.engineeredBy")} </span>
            <span className="font-medium text-white/80">coded</span>
            <span className="mx-1.5 text-white/35">/</span>
            <span className="font-medium text-white/80">Sarfraz</span>
            <span className="text-white/45"> N.</span>
          </p>
          <div className="flex items-center gap-4 text-white/45">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-gold">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.501-1.11-1.501-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.818 0 .273.18.59.688.49C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z"/></svg>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-gold">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM6.814 20.452H3.861V9h2.953v11.452z"/></svg>
            </a>
            <a href="mailto:hello@visitwerabe.com" aria-label="Email" className="transition hover:text-gold">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5v-11Zm2.3-.5 7.2 6.15a.75.75 0 0 0 .98 0L19.69 6H4.3Zm15.7 1.73-6.52 5.57a2.25 2.25 0 0 1-2.94 0L4 7.23V17.5c0 .276.224.5.5.5h15a.5.5 0 0 0 .5-.5V7.23Z"/></svg>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 pt-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.bottomLeft")}</p>
          <p className="text-white/60">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
