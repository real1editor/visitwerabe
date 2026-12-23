"use client";

import { Globe2 } from "lucide-react";
import { useI18n, type Lang } from "@/i18n/I18nProvider";

const options: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "am", label: "አማርኛ" },
  { code: "stv", label: "ስልጥኛ" },
  { code: "ar", label: "العربية" },
  { code: "fr", label: "Français" },
];

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  return (
    <label className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs">
      <Globe2 className="h-4 w-4 text-gold" />
      <span className="sr-only">{t("common.language")}</span>
      <select
        value={lang}
        onChange={(event) => setLang(event.target.value as Lang)}
        className="bg-transparent text-xs font-medium outline-none"
      >
        {options.map((option) => (
          <option key={option.code} value={option.code} className="text-obsidian">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
