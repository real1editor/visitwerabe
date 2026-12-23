"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { useTheme } from "@/components/ThemeProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PwaInstallButton } from "@/components/PwaInstallButton";

const links = [
  ["/", "home"], ["/news", "news"], ["/destinations", "destinations"], ["/hotels", "hotels"],
  ["/culture", "culture"], ["/gallery", "gallery"], ["/ai", "ai"], ["/invest", "invest"],
  ["/calendar", "calendar"], ["/plan", "plan"],
] as const;

export function Navbar() {
  const { t } = useI18n();
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-obsidian/85 text-white backdrop-blur-xl">
      <div className="wrap flex h-20 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 bg-gold/10 text-lg text-gold">◆</span>
          <span>
            <span className="block text-[10px] font-semibold tracking-[0.3em] text-gold">VISIT</span>
            <span className="block text-lg font-bold leading-none">WERABE</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-4 text-xs xl:flex">
          {links.map(([href, key]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "text-gold" : "text-white/75 hover:text-gold"}>
              {t(`nav.${key}`)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button type="button" onClick={toggle} aria-label={t("common.toggleTheme")} className="rounded-full border border-white/15 p-2 text-gold">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <PwaInstallButton />
          <button type="button" onClick={() => setOpen(!open)} aria-label={t("common.menu")} aria-expanded={open} aria-controls="mobile-navigation" className="rounded-full border border-white/15 p-2 xl:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-navigation" aria-label="Mobile" className="border-t border-white/10 bg-obsidian px-6 py-4 xl:hidden">
          <div className="grid gap-2">
            {links.map(([href, key]) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-gold">
                {t(`nav.${key}`)}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
