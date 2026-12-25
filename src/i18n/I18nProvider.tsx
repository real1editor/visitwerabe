"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import en from "@/i18n/en.json";
import am from "@/i18n/am.json";
import stv from "@/i18n/stv.json";
import ar from "@/i18n/ar.json";
import fr from "@/i18n/fr.json";
import om from "@/i18n/om.json";
import ti from "@/i18n/ti.json";
import so from "@/i18n/so.json";
import es from "@/i18n/es.json";
import pt from "@/i18n/pt.json";
import zh from "@/i18n/zh.json";

export type Lang = "en" | "am" | "om" | "ti" | "so" | "fr" | "es" | "pt" | "ar" | "zh" | "stv";
// New locales start from the English dictionary and override localized UI labels.
const dicts: Record<Lang, unknown> = { en, am, om, ti, so, fr, es, pt, ar, zh, stv };

type Ctx = { lang: Lang; setLang: (lang: Lang) => void; t: (key: string) => string };
const I18nContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: () => "" });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("werabe-lang") as Lang | null;
    if (saved && dicts[saved]) setLang(saved);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("werabe-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  function t(key: string) {
    const read = (source: unknown) => key.split(".").reduce<unknown>((value, part) => {
      if (value && typeof value === "object") return (value as Record<string, unknown>)[part];
      return undefined;
    }, source);
    const value = read(dicts[lang]) ?? read(dicts.en);
    return typeof value === "string" ? value : key;
  }

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);