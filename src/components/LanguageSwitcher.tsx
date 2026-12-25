"use client";

import { ChevronDown, Globe } from "lucide-react";
import { useI18n, type Lang } from "@/i18n/I18nProvider";

const options: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "am", label: "አማርኛ" },
  { code: "stv", label: "ስልጥኛ" },
  { code: "ar", label: "العربية" },
  { code: "om", label: "Afaan Oromoo" },
];

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  const current = options.find((o) => o.code === lang) ?? options[0];

  return (
    <label className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/90 transition hover:border-gold/50 hover:text-white">
      <Globe className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
      <span className="sr-only">{t("common.language")}</span>
      <span className="max-w-[7.5rem] truncate">{current.label}</span>
      <ChevronDown className="h-3.5 w-3.5 text-white/60 transition group-hover:text-gold" aria-hidden="true" />
      <select
        value={lang}
        onChange={(event) => setLang(event.target.value as Lang)}
        aria-label={t("common.language")}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        {options.map((option) => (
          <option key={option.code} value={option.code} className="bg-obsidian text-white">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
