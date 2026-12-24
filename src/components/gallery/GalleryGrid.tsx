"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { galleryItems, galleryFilters } from "@/data/gallery";

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof galleryFilters)[number]["id"]>("all");
  const [active, setActive] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const visible = filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  function open(index: number, el: HTMLButtonElement) {
    triggerRef.current = el;
    setActive(index);
  }
  function close() {
    setActive(null);
    triggerRef.current?.focus();
  }
  function prev() {
    setActive((i) => (i === null ? i : (i - 1 + visible.length) % visible.length));
  }
  function next() {
    setActive((i) => (i === null ? i : (i + 1) % visible.length));
  }

  useEffect(() => {
    if (active !== null) closeBtnRef.current?.focus();
  }, [active]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (active === null) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"));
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

  const current = active !== null ? visible[active] : null;

  return (
    <section className="bg-obsidian py-14 text-white sm:py-16">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3" role="group" aria-label="Gallery filters">
          {galleryFilters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { setFilter(item.id); setActive(null); }}
                aria-pressed={selected}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${selected ? "bg-gold text-obsidian" : "border border-white/15 text-white/75 hover:border-gold/50 hover:text-white"}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => open(index, e.currentTarget)}
              className="group mb-4 block w-full overflow-hidden rounded-[22px] border border-border bg-charcoal text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label={`Open photo: ${item.title}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${item.title} - ${item.caption}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-xl font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm text-white/72 line-clamp-2">{item.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {current && active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={close}
        >
          <div ref={dialogRef} className="mx-auto flex h-full w-full max-w-7xl flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 pb-4 text-white">
              <div className="min-w-0">
                <p className="font-display text-2xl font-semibold">{current.title}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/70">
                  <span>{current.caption}</span>
                  {current.location && (
                    <span className="inline-flex items-center gap-1 text-gold/90"><MapPin className="h-3.5 w-3.5" /> {current.location}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden text-sm text-white/50 sm:block">{active + 1} / {visible.length}</span>
                <button ref={closeBtnRef} type="button" onClick={close} aria-label="Close lightbox" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white hover:border-gold hover:text-gold">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <button type="button" onClick={prev} aria-label="Previous photo" className="absolute left-0 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/35 text-white backdrop-blur hover:border-gold hover:text-gold sm:left-2">
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="relative h-full min-h-[50vh] w-full max-w-6xl">
                <Image
                  src={current.image}
                  alt={`${current.title} - ${current.caption}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              <button type="button" onClick={next} aria-label="Next photo" className="absolute right-0 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/35 text-white backdrop-blur hover:border-gold hover:text-gold sm:right-2">
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <div className="pt-4 text-center text-xs text-white/40 sm:hidden">{active + 1} / {visible.length}</div>
          </div>
        </div>
      )}
    </section>
  );
}