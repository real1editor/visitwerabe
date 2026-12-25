"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PwaInstallButton } from "@/components/PwaInstallButton";

const links = [
  ["/", "home"],
  ["/news", "news"],
  ["/destinations", "destinations"],
  ["/hotels", "hotels"],
  ["/culture", "culture"],
  ["/gallery", "gallery"],
  ["/ai", "ai"],
  ["/invest", "invest"],
  ["/calendar", "calendar"],
] as const;

function BrandMark() {
  return (
    <span className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/45 bg-[#12110F]" aria-hidden="true">
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="13" stroke="#EAB308" strokeWidth="1" opacity="0.9" />
        <circle cx="16" cy="16" r="9.5" stroke="#EAB308" strokeWidth="0.75" opacity="0.45" />
        <path d="M16 6.5L17.6 11.2L22.5 11.5L18.7 14.6L20 19.5L16 16.7L12 19.5L13.3 14.6L9.5 11.5L14.4 11.2L16 6.5Z" fill="#EAB308" fillOpacity="0.18" stroke="#EAB308" strokeWidth="0.8" strokeLinejoin="round" />
        <path d="M16 11.5V21.5M11.5 16H20.5" stroke="#EAB308" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M8.5 23.5C10.5 21.8 13 21 16 21C19 21 21.5 21.8 23.5 23.5" stroke="#EAB308" strokeWidth="0.8" strokeLinecap="round" />
        <circle cx="16" cy="16" r="1.2" fill="#EAB308" />
      </svg>
      <span className="pointer-events-none absolute -inset-0.5 rounded-full border border-gold/10" />
    </span>
  );
}

export function Navbar() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-obsidian/92 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-full max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-3" onClick={() => setOpen(false)} aria-label="Visit Werabe home">
          <BrandMark />
          <span className="min-w-0 leading-none">
            <span className="block font-display text-[1.7rem] font-semibold tracking-tight text-gold sm:text-[1.9rem]">
              Visit <span className="text-[#F2D37A]">Werabe</span>
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {links.map(([href, key]) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-2 text-[13px] font-medium tracking-wide transition-colors ${
                  active ? "text-gold" : "text-white/78 hover:text-white"
                }`}
              >
                {t(`nav.${key}`)}
                <span
                  className={`absolute inset-x-0 -bottom-[27px] h-[2px] rounded-full bg-gold transition-opacity ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <PwaInstallButton />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={t("common.menu")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/85 transition hover:border-gold/50 hover:text-gold xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-navigation" aria-label="Mobile" className="border-t border-border bg-[#100F0E] px-4 py-4 xl:hidden">
          <div className="mb-4 sm:hidden">
            <LanguageSwitcher />
          </div>
          <div className="grid gap-1">
            {links.map(([href, key]) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                    active ? "bg-gold/10 text-gold" : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{t(`nav.${key}`)}</span>
                  {active ? <span className="h-1.5 w-1.5 rounded-full bg-gold" /> : null}
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}
