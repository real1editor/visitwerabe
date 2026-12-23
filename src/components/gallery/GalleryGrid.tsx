"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { galleryItems, galleryFilters } from "@/data/gallery";

export function GalleryGrid() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const visible = filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  function close() {
    setActive(null);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (active === null) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") setActive((active + 1) % visible.length);
      if (event.key === "ArrowLeft") setActive((active - 1 + visible.length) % visible.length);
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'));
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (first && last) {
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, visible.length]);

  return (
    <div className="wrap py-16">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Gallery filters">
        {galleryFilters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => { setFilter(item.id); setActive(null); }}
            aria-pressed={filter === item.id}
            className={`rounded-full border px-4 py-2 text-xs font-semibold ${filter === item.id ? "border-gold bg-gold text-obsidian" : "border-white/15 text-white/70"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={(event) => { triggerRef.current = event.currentTarget; setActive(index); }}
            className="group mb-4 block w-full overflow-hidden rounded-2xl text-start"
          >
            <div className="relative aspect-[4/3]">
              <Image src={item.image} alt={`${item.title} — ${item.caption}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="bg-charcoal p-3">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="muted text-xs">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>
      {active !== null && visible[active] ? (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4" onClick={close}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${visible[active].title} photo`}
            className="relative h-[75vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" autoFocus className="absolute end-5 top-5 z-10 text-white" onClick={close} aria-label="Close"><X className="h-8 w-8" /></button>
            <Image src={visible[active].image} alt={`${visible[active].title} — ${visible[active].caption}`} fill sizes="100vw" className="object-contain" />
            <p className="absolute inset-x-0 bottom-0 bg-black/60 p-4 text-center text-sm text-white">{visible[active].caption}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
