"use client";

import { useState } from "react";
import { calendarEvents } from "@/data/calendarEvents";
import { useI18n } from "@/i18n/I18nProvider";

const filters = ["all", "religious", "cultural", "municipal"] as const;

export function CalendarList() {
  const { t } = useI18n();
  const [type, setType] = useState<(typeof filters)[number]>("all");
  const visible = [...calendarEvents]
    .filter((event) => type === "all" || event.type === type)
    .sort((a, b) => a.month - b.month);

  return (
    <div className="wrap py-16">
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("calendar.all")}>
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setType(item)}
            aria-pressed={type === item}
            className={`rounded-full border px-4 py-2 text-xs font-semibold ${type === item ? "border-gold bg-gold text-obsidian" : "border-white/15 text-white/70"}`}
          >
            {t(`calendar.${item}`)}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-4">
        {visible.map((event) => (
          <article key={event.id} className="grid gap-4 rounded-2xl border border-white/10 bg-charcoal p-5 md:grid-cols-[180px_1fr]">
            <div>
              <p className="text-xs uppercase tracking-wider text-gold"><span className="sr-only">{t("common.gregorian")}: </span>{event.gregorian}</p>
              <p className="mt-1 text-sm text-white/70" lang="am"><span className="sr-only">{t("common.ec")}: </span>{event.ethiopian}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold">{event.title}</h2>
              <p className="muted mt-1 text-sm">{event.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
